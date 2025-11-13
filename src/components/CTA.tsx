import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <Card className="relative overflow-hidden border-0 bg-gradient-primary shadow-glow">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          
          <div className="relative z-10 p-12 md:p-16 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">
                Ready to Transform Your Mortgage Origination?
              </h2>
              
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                Join leading Australian financial institutions leveraging data-driven insights 
                for superior risk management and competitive advantage.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button 
                  variant="accent" 
                  size="lg"
                  className="group"
                >
                  Schedule Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-card/20"
                >
                  <Mail className="w-5 h-5" />
                  Contact Sales
                </Button>
              </div>

              <div className="pt-8 flex flex-wrap justify-center gap-8 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Basel Compliant
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  APRA Approved
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Enterprise Ready
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  24/7 Support
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CTA;
