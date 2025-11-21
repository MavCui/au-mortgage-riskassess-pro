import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Calculator, TrendingUp, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

export default function RiskCalculator() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [assessment, setAssessment] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    applicant_name: "John Smith",
    loan_amount: "250000",
    property_value: "400000",
    mortgage_due: "180000",
    loan_reason: "HomeImp",
    job_type: "ProfExe",
    years_on_job: "8",
    derogatory_records: "0",
    delinquent_lines: "0",
    credit_age_months: "156",
    recent_inquiries: "1",
    credit_lines: "12",
    debt_income_ratio: "28",
    economic_tier: "AMBER"
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCalculate = async () => {
    setLoading(true);
    setAssessment(null);

    try {
      // Save application to database first
      const { data: appData, error: appError } = await supabase
        .from('loan_applications')
        .insert({
          applicant_name: formData.applicant_name || 'Anonymous',
          loan_amount: parseFloat(formData.loan_amount),
          property_value: parseFloat(formData.property_value) || null,
          mortgage_due: parseFloat(formData.mortgage_due) || null,
          loan_reason: formData.loan_reason,
          job_type: formData.job_type,
          years_on_job: parseFloat(formData.years_on_job) || null,
          derogatory_records: parseInt(formData.derogatory_records),
          delinquent_lines: parseInt(formData.delinquent_lines),
          credit_age_months: parseFloat(formData.credit_age_months) || null,
          recent_inquiries: parseInt(formData.recent_inquiries),
          credit_lines: parseInt(formData.credit_lines) || null,
          debt_income_ratio: parseFloat(formData.debt_income_ratio) || null,
          status: 'processing'
        })
        .select()
        .single();

      if (appError) throw appError;

      // Call risk calculation API
      const { data, error } = await supabase.functions.invoke('calculate-risk', {
        body: {
          applicationId: appData.id,
          economicTier: formData.economic_tier,
          features: {
            loan_amount: parseFloat(formData.loan_amount),
            property_value: parseFloat(formData.property_value) || parseFloat(formData.loan_amount) * 1.5,
            mortgage_due: parseFloat(formData.mortgage_due) || parseFloat(formData.loan_amount) * 0.8,
            loan_reason: formData.loan_reason,
            job_type: formData.job_type,
            years_on_job: parseFloat(formData.years_on_job) || 5,
            derogatory_records: parseInt(formData.derogatory_records),
            delinquent_lines: parseInt(formData.delinquent_lines),
            credit_age_months: parseFloat(formData.credit_age_months) || 100,
            recent_inquiries: parseInt(formData.recent_inquiries),
            credit_lines: parseInt(formData.credit_lines) || 10,
            debt_income_ratio: parseFloat(formData.debt_income_ratio) || 35
          }
        }
      });

      if (error) throw error;

      // Update application status
      await supabase
        .from('loan_applications')
        .update({ status: 'completed' })
        .eq('id', appData.id);

      setAssessment(data.assessment);
      
      toast({
        title: "Risk Assessment Complete",
        description: `Decision: ${data.assessment.decision}`,
      });
    } catch (error: any) {
      console.error('Calculation error:', error);
      toast({
        title: "Assessment Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'APPROVE': return 'bg-green-500';
      case 'REFER': return 'bg-yellow-500';
      case 'DECLINE': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskGradeColor = (grade: string) => {
    if (['A', 'B'].includes(grade)) return 'text-green-600';
    if (['C', 'D'].includes(grade)) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Risk Assessment Calculator</h1>
        <p className="text-muted-foreground">
          Calculate PD, LGD, EAD and make lending decisions based on economic scenarios
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Application Details
              </CardTitle>
              <CardDescription>
                Enter loan application information for risk assessment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="applicant_name">Applicant Name</Label>
                  <Input
                    id="applicant_name"
                    value={formData.applicant_name}
                    onChange={(e) => handleInputChange('applicant_name', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="loan_amount">Loan Amount ($)*</Label>
                  <Input
                    id="loan_amount"
                    type="number"
                    value={formData.loan_amount}
                    onChange={(e) => handleInputChange('loan_amount', e.target.value)}
                    placeholder="250000"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="property_value">Property Value ($)</Label>
                  <Input
                    id="property_value"
                    type="number"
                    value={formData.property_value}
                    onChange={(e) => handleInputChange('property_value', e.target.value)}
                    placeholder="350000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mortgage_due">Mortgage Due ($)</Label>
                  <Input
                    id="mortgage_due"
                    type="number"
                    value={formData.mortgage_due}
                    onChange={(e) => handleInputChange('mortgage_due', e.target.value)}
                    placeholder="200000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loan_reason">Loan Reason</Label>
                  <Select value={formData.loan_reason} onValueChange={(v) => handleInputChange('loan_reason', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HomeImp">Home Improvement</SelectItem>
                      <SelectItem value="DebtCon">Debt Consolidation</SelectItem>
                      <SelectItem value="Missing">Not Specified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="job_type">Job Type</Label>
                  <Select value={formData.job_type} onValueChange={(v) => handleInputChange('job_type', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ProfExe">Professional/Executive</SelectItem>
                      <SelectItem value="Mgr">Manager</SelectItem>
                      <SelectItem value="Office">Office Worker</SelectItem>
                      <SelectItem value="Sales">Sales</SelectItem>
                      <SelectItem value="Self">Self-Employed</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                      <SelectItem value="Missing">Not Specified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="years_on_job">Years on Job</Label>
                  <Input
                    id="years_on_job"
                    type="number"
                    step="0.1"
                    value={formData.years_on_job}
                    onChange={(e) => handleInputChange('years_on_job', e.target.value)}
                    placeholder="5.0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="debt_income_ratio">Debt-to-Income Ratio (%)</Label>
                  <Input
                    id="debt_income_ratio"
                    type="number"
                    step="0.01"
                    value={formData.debt_income_ratio}
                    onChange={(e) => handleInputChange('debt_income_ratio', e.target.value)}
                    placeholder="35.5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="credit_age_months">Credit Age (Months)</Label>
                  <Input
                    id="credit_age_months"
                    type="number"
                    value={formData.credit_age_months}
                    onChange={(e) => handleInputChange('credit_age_months', e.target.value)}
                    placeholder="120"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="credit_lines">Number of Credit Lines</Label>
                  <Input
                    id="credit_lines"
                    type="number"
                    value={formData.credit_lines}
                    onChange={(e) => handleInputChange('credit_lines', e.target.value)}
                    placeholder="10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="derogatory_records">Derogatory Records</Label>
                  <Input
                    id="derogatory_records"
                    type="number"
                    value={formData.derogatory_records}
                    onChange={(e) => handleInputChange('derogatory_records', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delinquent_lines">Delinquent Lines</Label>
                  <Input
                    id="delinquent_lines"
                    type="number"
                    value={formData.delinquent_lines}
                    onChange={(e) => handleInputChange('delinquent_lines', e.target.value)}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recent_inquiries">Recent Credit Inquiries</Label>
                  <Input
                    id="recent_inquiries"
                    type="number"
                    value={formData.recent_inquiries}
                    onChange={(e) => handleInputChange('recent_inquiries', e.target.value)}
                    placeholder="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="economic_tier">Economic Scenario</Label>
                  <Select value={formData.economic_tier} onValueChange={(v) => handleInputChange('economic_tier', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GREEN">🟢 Strong Economy (Green)</SelectItem>
                      <SelectItem value="AMBER">🟠 Moderate Stress (Amber)</SelectItem>
                      <SelectItem value="RED">🔴 Severe Stress (Red)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleCalculate} 
                disabled={loading || !formData.loan_amount}
                className="w-full"
                size="lg"
              >
                {loading ? 'Calculating...' : 'Calculate Risk Assessment'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Assessment Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!assessment ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">Demo Data Loaded</p>
                  <p className="text-sm mt-2">Click "Calculate Risk Assessment" to see results</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center pb-4 border-b">
                    <Badge className={`${getDecisionColor(assessment.decision)} text-white text-lg px-4 py-2`}>
                      {assessment.decision}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-2">
                      {assessment.decision === 'APPROVE' && 'Application meets all risk criteria for approval'}
                      {assessment.decision === 'REFER' && 'Application requires manual review by underwriting team'}
                      {assessment.decision === 'DECLINE' && 'Application does not meet minimum risk requirements'}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Risk Score</span>
                        <span className="text-2xl font-bold">{assessment.risk_score}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Credit score derived from PD using industry-standard logarithmic transformation (300-850 range)
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">Confidence:</span>
                        <span className="font-medium">{(assessment.confidence_score * 100).toFixed(0)}%</span>
                      </div>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Risk Grade</span>
                        <span className={`text-2xl font-bold ${getRiskGradeColor(assessment.risk_grade)}`}>
                          {assessment.risk_grade}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Basel II-compliant rating scale (A-F) based on probability of default segmentation
                      </p>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">PD - Probability of Default</span>
                        <span className="text-lg font-bold">{(assessment.pd_probability * 100).toFixed(2)}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Likelihood of borrower defaulting within 12 months, calculated using Random Forest model with macro-economic adjustments
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">Model:</span>
                        <span className="font-medium">{assessment.model_version}</span>
                      </div>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">LGD - Loss Given Default</span>
                        <span className="text-lg font-bold">{(assessment.lgd_estimate * 100).toFixed(2)}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Expected loss severity if default occurs, adjusted by LTV ratio and loan purpose. Home improvement loans have lower LGD due to property value enhancement
                      </p>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">EAD - Exposure at Default</span>
                        <span className="text-lg font-bold">${(assessment.ead_estimate).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Total amount at risk if borrower defaults, including outstanding principal and accrued interest
                      </p>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Expected Loss (EL)</span>
                        <span className="text-lg font-bold">${(assessment.expected_loss).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Expected credit loss calculated as: EL = PD × LGD × EAD. Used for capital reserve requirements and pricing
                      </p>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Data Confidence Score</span>
                        <span className="text-lg font-bold">{(assessment.confidence_score * 100).toFixed(1)}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Assessment reliability based on data completeness. Higher scores indicate more complete borrower information
                      </p>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Economic Scenario</span>
                        <span className="text-lg font-bold">{assessment.economic_tier}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {assessment.economic_tier === 'GREEN' && 'Strong economy: low unemployment (3-4%), stable rates, low credit spreads'}
                        {assessment.economic_tier === 'AMBER' && 'Moderate stress: rising unemployment (5-6%), elevated rates, wider credit spreads'}
                        {assessment.economic_tier === 'RED' && 'Severe stress: high unemployment (8%+), crisis-level rates, significant credit spread expansion'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </>
  );
}
