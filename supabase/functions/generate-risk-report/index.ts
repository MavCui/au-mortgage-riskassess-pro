import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const zhipuApiKey = Deno.env.get('ZHIPU_API_KEY');
    if (!zhipuApiKey) {
      throw new Error('ZHIPU_API_KEY is not configured');
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log('Fetching dashboard data...');

    // Fetch loan applications
    const { data: applications, error: appError } = await supabase
      .from('loan_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (appError) throw appError;

    // Fetch risk assessments
    const { data: assessments, error: assessError } = await supabase
      .from('risk_assessments')
      .select('*')
      .order('created_at', { ascending: false });

    if (assessError) throw assessError;

    // Calculate statistics
    const totalApps = applications?.length || 0;
    const approved = assessments?.filter(a => a.decision === 'APPROVE').length || 0;
    const referred = assessments?.filter(a => a.decision === 'REFER').length || 0;
    const declined = assessments?.filter(a => a.decision === 'DECLINE').length || 0;
    
    const approvalRate = totalApps > 0 ? ((approved / totalApps) * 100).toFixed(1) : '0';
    const avgPD = assessments && assessments.length > 0
      ? (assessments.reduce((sum, a) => sum + Number(a.pd_probability), 0) / assessments.length).toFixed(4)
      : '0';
    const avgScore = assessments && assessments.length > 0
      ? Math.round(assessments.reduce((sum, a) => sum + a.risk_score, 0) / assessments.length)
      : 0;

    // Prepare data summary for AI
    const dataSummary = {
      totalApplications: totalApps,
      approvalRate: `${approvalRate}%`,
      averagePD: avgPD,
      averageRiskScore: avgScore,
      decisionsBreakdown: {
        approved,
        referred,
        declined
      },
      recentApplications: applications?.slice(0, 10).map(app => ({
        applicant: app.applicant_name,
        loanAmount: app.loan_amount,
        status: app.status
      }))
    };

    console.log('Calling Zhipu AI...');

    // Call Zhipu AI API
    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${zhipuApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-4-plus',
        messages: [
          {
            role: 'system',
            content: 'You are an expert credit risk management analyst. Generate comprehensive risk management reports with actionable strategic recommendations based on portfolio data.'
          },
          {
            role: 'user',
            content: `Based on the following mortgage loan portfolio data, generate a comprehensive risk management report with strategic improvement recommendations:

Portfolio Summary:
- Total Applications: ${dataSummary.totalApplications}
- Approval Rate: ${dataSummary.approvalRate}
- Average Probability of Default (PD): ${dataSummary.averagePD}
- Average Risk Score: ${dataSummary.averageRiskScore}
- Decisions: ${approved} Approved, ${referred} Referred, ${declined} Declined

Please provide:
1. **Executive Summary** - Key findings and overall portfolio health
2. **Risk Analysis** - Detailed analysis of current risk profile, PD trends, and approval patterns
3. **Portfolio Performance** - Assessment of decision quality and risk-adjusted returns
4. **Key Risk Indicators** - Critical metrics and warning signals
5. **Strategic Recommendations** - Actionable strategies to improve risk management and optimize approvals
6. **Action Plan** - Prioritized steps for implementation

Format the report in clear sections with specific data points and metrics. Make it professional and actionable for senior management.`
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Zhipu AI error:', response.status, errorText);
      throw new Error(`Zhipu AI API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('AI response received');

    const reportContent = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ 
        report: reportContent,
        metadata: {
          generatedAt: new Date().toISOString(),
          portfolioStats: dataSummary
        }
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in generate-risk-report function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
