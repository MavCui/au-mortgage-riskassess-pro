import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, FileText, Download, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function AIRiskReport() {
  const [report, setReport] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [metadata, setMetadata] = useState<any>(null);

  const generateReport = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-risk-report');
      
      if (error) throw error;
      
      setReport(data.report);
      setMetadata(data.metadata);
      toast.success("AI Risk Management Report generated successfully");
    } catch (error: any) {
      console.error('Error generating report:', error);
      toast.error("Failed to generate report: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = (format: 'md' | 'txt' | 'pdf') => {
    if (!report) {
      toast.error("Please generate a report first");
      return;
    }

    const timestamp = new Date().toISOString().split('T')[0];
    const fileName = `Risk_Management_Report_${timestamp}`;

    if (format === 'md' || format === 'txt') {
      // Export as Markdown or Text
      const content = `# AI-Powered Risk Management Report\n\nGenerated: ${metadata?.generatedAt || new Date().toISOString()}\n\n---\n\n${report}`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileName}.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`Report exported as ${format.toUpperCase()}`);
    } else if (format === 'pdf') {
      // Export as PDF using browser print
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>${fileName}</title>
              <style>
                body {
                  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                  line-height: 1.6;
                  color: #333;
                  max-width: 800px;
                  margin: 0 auto;
                  padding: 40px 20px;
                }
                h1, h2, h3 { color: #1a1a1a; margin-top: 24px; }
                h1 { font-size: 28px; border-bottom: 3px solid #4F46E5; padding-bottom: 10px; }
                h2 { font-size: 22px; border-bottom: 2px solid #E5E7EB; padding-bottom: 8px; }
                h3 { font-size: 18px; }
                ul, ol { margin-left: 20px; }
                li { margin: 8px 0; }
                strong { color: #1a1a1a; }
                .metadata { 
                  background: #F3F4F6; 
                  padding: 16px; 
                  border-radius: 8px; 
                  margin: 20px 0;
                  font-size: 14px;
                }
                @media print {
                  body { padding: 20px; }
                }
              </style>
            </head>
            <body>
              <h1>AI-Powered Risk Management Report</h1>
              <div class="metadata">
                <strong>Generated:</strong> ${new Date(metadata?.generatedAt || Date.now()).toLocaleString()}<br>
                <strong>Portfolio Size:</strong> ${metadata?.portfolioStats?.totalApplications || 'N/A'} applications<br>
                <strong>Approval Rate:</strong> ${metadata?.portfolioStats?.approvalRate || 'N/A'}
              </div>
              ${report.split('\n').map(line => {
                if (line.startsWith('# ')) return `<h1>${line.substring(2)}</h1>`;
                if (line.startsWith('## ')) return `<h2>${line.substring(3)}</h2>`;
                if (line.startsWith('### ')) return `<h3>${line.substring(4)}</h3>`;
                if (line.startsWith('**') && line.endsWith('**')) return `<strong>${line.substring(2, line.length - 2)}</strong>`;
                if (line.startsWith('- ')) return `<li>${line.substring(2)}</li>`;
                if (line.trim() === '') return '<br>';
                return `<p>${line}</p>`;
              }).join('')}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.onload = () => {
          printWindow.print();
          toast.success("Opening print dialog for PDF export");
        };
      }
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Risk Management Report</h2>
            <p className="text-sm text-muted-foreground">
              ML-powered analysis with strategic recommendations
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {report && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportReport('md')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                MD
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportReport('txt')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                TXT
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportReport('pdf')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                PDF
              </Button>
            </>
          )}
          <Button
            onClick={generateReport}
            disabled={loading}
            className="gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="text-muted-foreground">
            AI is analyzing portfolio data and generating comprehensive report...
          </p>
        </div>
      )}

      {report && !loading && (
        <div className="prose prose-sm max-w-none">
          <div className="bg-muted/50 p-4 rounded-lg mb-6 text-sm">
            <strong>Generated:</strong> {new Date(metadata?.generatedAt || Date.now()).toLocaleString()}
            <br />
            <strong>Portfolio Size:</strong> {metadata?.portfolioStats?.totalApplications || 'N/A'} applications
            <br />
            <strong>Approval Rate:</strong> {metadata?.portfolioStats?.approvalRate || 'N/A'}
          </div>
          
          <div className="bg-card rounded-lg p-6 border">
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h1 className="text-2xl font-bold mt-6 mb-4 text-foreground">{children}</h1>,
                h2: ({ children }) => <h2 className="text-xl font-semibold mt-5 mb-3 text-foreground border-b pb-2">{children}</h2>,
                h3: ({ children }) => <h3 className="text-lg font-semibold mt-4 mb-2 text-foreground">{children}</h3>,
                p: ({ children }) => <p className="mb-4 text-foreground leading-relaxed">{children}</p>,
                ul: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-2 text-foreground">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-2 text-foreground">{children}</ol>,
                li: ({ children }) => <li className="text-foreground">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
              }}
            >
              {report}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {!report && !loading && (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Click "Generate Report" to create an AI-powered risk management analysis</p>
          <p className="text-sm mt-2">
            Our ML models will analyze current portfolio data and provide strategic recommendations
          </p>
        </div>
      )}
    </Card>
  );
}
