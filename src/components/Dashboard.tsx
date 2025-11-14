import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { BarChart3, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import AIRiskReport from "@/components/AIRiskReport";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalApplications: 0,
    approvedCount: 0,
    referredCount: 0,
    declinedCount: 0,
    averagePD: 0,
    averageScore: 0,
    approvalRate: 0
  });

  const [recentAssessments, setRecentAssessments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load applications
      const { data: applications, error: appError } = await supabase
        .from('loan_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (appError) throw appError;

      // Load risk assessments
      const { data: assessments, error: assessError } = await supabase
        .from('risk_assessments')
        .select('*, loan_applications(*)')
        .order('created_at', { ascending: false })
        .limit(10);

      if (assessError) throw assessError;

      // Calculate statistics
      const approved = assessments?.filter(a => a.decision === 'APPROVE').length || 0;
      const referred = assessments?.filter(a => a.decision === 'REFER').length || 0;
      const declined = assessments?.filter(a => a.decision === 'DECLINE').length || 0;
      
      const avgPD = assessments?.length 
        ? assessments.reduce((sum, a) => sum + Number(a.pd_probability), 0) / assessments.length
        : 0;
      
      const avgScore = assessments?.length
        ? assessments.reduce((sum, a) => sum + a.risk_score, 0) / assessments.length
        : 0;

      const approvalRate = assessments?.length
        ? (approved / assessments.length) * 100
        : 0;

      setStats({
        totalApplications: applications?.length || 0,
        approvedCount: approved,
        referredCount: referred,
        declinedCount: declined,
        averagePD: avgPD,
        averageScore: avgScore,
        approvalRate: approvalRate
      });

      setRecentAssessments(assessments || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'APPROVE': return 'bg-green-500 text-white';
      case 'REFER': return 'bg-yellow-500 text-white';
      case 'DECLINE': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'APPROVE': return <CheckCircle className="h-4 w-4" />;
      case 'REFER': return <Clock className="h-4 w-4" />;
      case 'DECLINE': return <AlertCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Advanced Mortgage Risk Scorecard System</h1>
          <p className="text-muted-foreground">
            Professional-Grade PD/LGD/EAD Assessment with Macro-Economic Intelligence
          </p>
        </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalApplications}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approval Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.approvalRate.toFixed(1)}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average PD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{(stats.averagePD * 100).toFixed(2)}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{Math.round(stats.averageScore)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Decision Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-5 w-5" />
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-700">{stats.approvedCount}</div>
            <p className="text-sm text-muted-foreground mt-1">
              {stats.totalApplications > 0 
                ? `${((stats.approvedCount / stats.totalApplications) * 100).toFixed(1)}% of total`
                : '0% of total'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-yellow-200 bg-yellow-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-yellow-700">
              <Clock className="h-5 w-5" />
              Referred
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-700">{stats.referredCount}</div>
            <p className="text-sm text-muted-foreground mt-1">
              {stats.totalApplications > 0 
                ? `${((stats.referredCount / stats.totalApplications) * 100).toFixed(1)}% of total`
                : '0% of total'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertCircle className="h-5 w-5" />
              Declined
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-700">{stats.declinedCount}</div>
            <p className="text-sm text-muted-foreground mt-1">
              {stats.totalApplications > 0 
                ? `${((stats.declinedCount / stats.totalApplications) * 100).toFixed(1)}% of total`
                : '0% of total'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI Risk Management Report */}
      <div className="mb-8">
        <AIRiskReport />
      </div>

      {/* Recent Assessments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Recent Risk Assessments
          </CardTitle>
          <CardDescription>Latest loan applications and their risk evaluations</CardDescription>
        </CardHeader>
        <CardContent>
          {recentAssessments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No assessments yet. Start by calculating your first risk assessment.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentAssessments.map((assessment) => (
                <div 
                  key={assessment.id} 
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Badge className={getDecisionColor(assessment.decision)}>
                      <span className="flex items-center gap-1">
                        {getDecisionIcon(assessment.decision)}
                        {assessment.decision}
                      </span>
                    </Badge>
                    <div className="flex-1">
                      <p className="font-medium">
                        {assessment.loan_applications?.applicant_name || 'Anonymous'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ${(assessment.loan_applications?.loan_amount || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-medium">Score: {assessment.risk_score}</p>
                    <p className="text-sm text-muted-foreground">
                      PD: {(assessment.pd_probability * 100).toFixed(2)}%
                    </p>
                  </div>
                  <div className="ml-4 text-sm text-muted-foreground">
                    Grade: <span className="font-bold">{assessment.risk_grade}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      </div>
    </>
  );
}
