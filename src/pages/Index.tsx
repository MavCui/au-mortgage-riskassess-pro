import Hero from "@/components/Hero";
import Features from "@/components/Features";
import MarketInsights from "@/components/MarketInsights";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Features />
      <MarketInsights />
      <CTA />
      
      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Home Loan Risk Assessment Platform. Built for Australian Financial Institutions.</p>
            <p className="mt-2">Powered by advanced ML algorithms and real-time market data.</p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
