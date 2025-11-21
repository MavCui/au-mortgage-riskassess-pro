-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Loan applications table
CREATE TABLE public.loan_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  loan_amount DECIMAL(12, 2) NOT NULL,
  mortgage_due DECIMAL(12, 2),
  property_value DECIMAL(12, 2),
  loan_reason TEXT CHECK (loan_reason IN ('HomeImp', 'DebtCon', 'Missing')),
  job_type TEXT CHECK (job_type IN ('Other', 'Office', 'Sales', 'Mgr', 'ProfExe', 'Self', 'Missing')),
  years_on_job DECIMAL(4, 1),
  derogatory_records INTEGER DEFAULT 0,
  delinquent_lines INTEGER DEFAULT 0,
  credit_age_months DECIMAL(8, 2),
  recent_inquiries INTEGER DEFAULT 0,
  credit_lines INTEGER DEFAULT 0,
  debt_income_ratio DECIMAL(6, 2),
  applicant_name TEXT,
  application_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Risk assessments table
CREATE TABLE public.risk_assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  application_id UUID REFERENCES public.loan_applications(id) ON DELETE CASCADE,
  pd_probability DECIMAL(6, 4) NOT NULL,
  risk_score INTEGER NOT NULL,
  risk_grade TEXT CHECK (risk_grade IN ('A', 'B', 'C', 'D', 'E', 'F')),
  decision TEXT NOT NULL CHECK (decision IN ('APPROVE', 'REFER', 'DECLINE')),
  economic_tier TEXT NOT NULL CHECK (economic_tier IN ('GREEN', 'AMBER', 'RED')),
  lgd_estimate DECIMAL(6, 4),
  ead_estimate DECIMAL(12, 2),
  expected_loss DECIMAL(12, 2),
  confidence_score DECIMAL(5, 2),
  model_version TEXT DEFAULT 'RF_v1.0',
  assessment_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Economic scenarios for stress testing
CREATE TABLE public.economic_scenarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scenario_name TEXT NOT NULL UNIQUE,
  unemployment_rate DECIMAL(4, 2) NOT NULL,
  cpi_yoy DECIMAL(4, 2) NOT NULL,
  mortgage_rate DECIMAL(4, 2) NOT NULL,
  credit_spread DECIMAL(4, 2) NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('GREEN', 'AMBER', 'RED')),
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Stress test results
CREATE TABLE public.stress_test_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scenario_id UUID REFERENCES public.economic_scenarios(id) ON DELETE CASCADE,
  portfolio_size INTEGER NOT NULL,
  total_exposure DECIMAL(15, 2) NOT NULL,
  expected_defaults INTEGER NOT NULL,
  expected_loss DECIMAL(15, 2) NOT NULL,
  approval_rate DECIMAL(5, 2) NOT NULL,
  average_pd DECIMAL(6, 4) NOT NULL,
  test_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Batch processing jobs
CREATE TABLE public.batch_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_name TEXT NOT NULL,
  file_name TEXT NOT NULL,
  total_records INTEGER DEFAULT 0,
  processed_records INTEGER DEFAULT 0,
  approved_count INTEGER DEFAULT 0,
  referred_count INTEGER DEFAULT 0,
  declined_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'queued' CHECK (status IN ('queued', 'processing', 'completed', 'failed')),
  error_message TEXT,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_loan_applications_status ON public.loan_applications(status);
CREATE INDEX idx_loan_applications_date ON public.loan_applications(application_date);
CREATE INDEX idx_risk_assessments_application ON public.risk_assessments(application_id);
CREATE INDEX idx_risk_assessments_decision ON public.risk_assessments(decision);
CREATE INDEX idx_risk_assessments_date ON public.risk_assessments(assessment_date);
CREATE INDEX idx_batch_jobs_status ON public.batch_jobs(status);

-- Insert default economic scenarios
INSERT INTO public.economic_scenarios (scenario_name, unemployment_rate, cpi_yoy, mortgage_rate, credit_spread, tier, description) VALUES
('Baseline - Strong Economy', 3.5, 2.5, 4.0, 0.8, 'GREEN', 'Normal economic conditions with low unemployment and stable rates'),
('Moderate Stress', 5.5, 4.5, 5.5, 1.5, 'AMBER', 'Moderate economic pressure with rising rates'),
('Severe Stress', 8.0, 6.5, 7.0, 2.5, 'RED', 'Severe recession with high unemployment and inflation'),
('Housing Crisis', 6.5, 3.0, 8.5, 3.0, 'RED', 'Housing market crash scenario'),
('Stagflation', 7.0, 8.0, 6.0, 2.0, 'RED', 'High inflation with stagnant growth');

-- Enable Row Level Security
ALTER TABLE public.loan_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.risk_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.economic_scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stress_test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_jobs ENABLE ROW LEVEL SECURITY;

-- Create policies (public access for demo, should be restricted in production)
CREATE POLICY "Allow public read access to loan_applications" ON public.loan_applications FOR SELECT USING (true);
CREATE POLICY "Allow public insert to loan_applications" ON public.loan_applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to loan_applications" ON public.loan_applications FOR UPDATE USING (true);

CREATE POLICY "Allow public read access to risk_assessments" ON public.risk_assessments FOR SELECT USING (true);
CREATE POLICY "Allow public insert to risk_assessments" ON public.risk_assessments FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to economic_scenarios" ON public.economic_scenarios FOR SELECT USING (true);
CREATE POLICY "Allow public read access to stress_test_results" ON public.stress_test_results FOR SELECT USING (true);
CREATE POLICY "Allow public insert to stress_test_results" ON public.stress_test_results FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read access to batch_jobs" ON public.batch_jobs FOR SELECT USING (true);
CREATE POLICY "Allow public insert to batch_jobs" ON public.batch_jobs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update to batch_jobs" ON public.batch_jobs FOR UPDATE USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger to loan_applications
CREATE TRIGGER update_loan_applications_updated_at
  BEFORE UPDATE ON public.loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();