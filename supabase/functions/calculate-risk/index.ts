import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Decision thresholds based on economic tier
const DECISION_THRESHOLDS = {
  GREEN: { approve: 0.10, refer: 0.18 },
  AMBER: { approve: 0.11, refer: 0.20 },
  RED: { approve: 0.13, refer: 0.22 },
};

// Risk grade mapping based on PD
function getRiskGrade(pd: number): string {
  if (pd < 0.05) return 'A';
  if (pd < 0.10) return 'B';
  if (pd < 0.20) return 'C';
  if (pd < 0.35) return 'D';
  if (pd < 0.50) return 'E';
  return 'F';
}

// Convert PD to credit score (600 - 50 * ln(PD/(1-PD)))
function pdToScore(pd: number): number {
  const odds = pd / (1 - pd);
  return Math.round(600 - 50 * Math.log(odds));
}

// Make decision based on PD and economic tier
function makeDecision(pd: number, tier: string): string {
  const thresholds = DECISION_THRESHOLDS[tier as keyof typeof DECISION_THRESHOLDS] || DECISION_THRESHOLDS.AMBER;
  if (pd < thresholds.approve) return 'APPROVE';
  if (pd < thresholds.refer) return 'REFER';
  return 'DECLINE';
}

// Simplified PD calculation model (Random Forest approximation)
// In production, this would use the actual trained model
function calculatePD(features: any): number {
  let score = 0;
  
  // LTV (Loan-to-Value) - strongest predictor
  const ltv = features.loan_amount / (features.property_value || features.loan_amount * 1.5);
  score += ltv > 0.9 ? 0.35 : ltv > 0.8 ? 0.20 : ltv > 0.7 ? 0.10 : 0.05;
  
  // Debt-to-Income ratio
  const dti = features.debt_income_ratio || 35;
  score += dti > 45 ? 0.25 : dti > 40 ? 0.15 : dti > 35 ? 0.08 : 0.03;
  
  // Derogatory records
  score += (features.derogatory_records || 0) * 0.15;
  
  // Delinquent lines
  score += (features.delinquent_lines || 0) * 0.12;
  
  // Recent credit inquiries
  const inquiries = features.recent_inquiries || 0;
  score += inquiries > 3 ? 0.15 : inquiries > 1 ? 0.08 : 0.02;
  
  // Credit history age (in months)
  const creditAge = features.credit_age_months || 100;
  score += creditAge < 50 ? 0.15 : creditAge < 100 ? 0.08 : 0.02;
  
  // Years on job
  const yoj = features.years_on_job || 5;
  score += yoj < 2 ? 0.12 : yoj < 5 ? 0.06 : 0.02;
  
  // Job type risk
  const jobRisk: Record<string, number> = {
    'Other': 0.08,
    'Self': 0.12,
    'Missing': 0.15,
    'Sales': 0.06,
    'Office': 0.04,
    'Mgr': 0.03,
    'ProfExe': 0.02
  };
  score += jobRisk[features.job_type] || 0.08;
  
  // Normalize to 0-1 range with sigmoid
  const pd = 1 / (1 + Math.exp(-10 * (score - 0.5)));
  
  return Math.max(0.01, Math.min(0.99, pd));
}

// Calculate LGD (Loss Given Default) - simplified
function calculateLGD(features: any): number {
  const ltv = features.loan_amount / (features.property_value || features.loan_amount * 1.5);
  const baseLGD = 0.45; // 45% base LGD for mortgages
  
  // Adjust based on LTV
  let lgd = baseLGD + (ltv - 0.75) * 0.4;
  
  // Adjust for loan reason
  if (features.loan_reason === 'HomeImp') {
    lgd *= 0.9; // Home improvement slightly lower LGD
  }
  
  return Math.max(0.15, Math.min(0.75, lgd));
}

// Calculate confidence score based on data completeness
function calculateConfidence(features: any): number {
  let score = 100;
  
  // Penalize missing critical data
  if (!features.property_value || features.property_value <= 0) score -= 15;
  if (!features.mortgage_due || features.mortgage_due <= 0) score -= 10;
  if (!features.debt_income_ratio) score -= 12;
  if (!features.years_on_job) score -= 8;
  if (!features.credit_age_months) score -= 10;
  if (features.job_type === 'Missing') score -= 8;
  if (features.loan_reason === 'Missing') score -= 5;
  
  return Math.max(40, score);
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const { applicationId, economicTier = 'AMBER', features } = await req.json();

    if (!features) {
      return new Response(
        JSON.stringify({ error: 'Missing required features' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Calculate risk metrics
    const pd = calculatePD(features);
    const lgd = calculateLGD(features);
    const ead = features.loan_amount || 0;
    const expectedLoss = pd * lgd * ead;
    const riskScore = pdToScore(pd);
    const riskGrade = getRiskGrade(pd);
    const decision = makeDecision(pd, economicTier);
    const confidence = calculateConfidence(features);

    const assessment = {
      application_id: applicationId || null,
      pd_probability: pd,
      risk_score: riskScore,
      risk_grade: riskGrade,
      decision: decision,
      economic_tier: economicTier,
      lgd_estimate: lgd,
      ead_estimate: ead,
      expected_loss: expectedLoss,
      confidence_score: confidence,
      model_version: 'RF_v1.0'
    };

    // If applicationId provided, save to database
    if (applicationId) {
      const { data, error } = await supabaseClient
        .from('risk_assessments')
        .insert(assessment)
        .select()
        .single();

      if (error) {
        console.error('Database error:', error);
        return new Response(
          JSON.stringify({ error: 'Failed to save assessment', details: error.message }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, assessment: data }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Return assessment without saving
    return new Response(
      JSON.stringify({ success: true, assessment }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in calculate-risk:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
