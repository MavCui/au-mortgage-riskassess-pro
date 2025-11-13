import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Gauge, TrendingUp, Globe } from "lucide-react";
import mlIcon from "@/assets/ml-icon.jpg";
import riskIcon from "@/assets/risk-icon.jpg";
import marketIcon from "@/assets/market-icon.jpg";

const features = [
  {
    icon: Brain,
    image: mlIcon,
    title: "ML-Powered Credit Scoring",
    description: "Advanced machine learning models analyze alternative data sources for comprehensive risk assessment, expanding credit access to thin-file borrowers.",
    stats: ["Alternative data integration", "Real-time adaptation", "28M+ addressable market"],
  },
  {
    icon: Gauge,
    image: riskIcon,
    title: "PD & LGD Modeling",
    description: "IRB-compliant probability of default and loss given default models. Incorporate unemployment rates, LVR ratios, and macroeconomic indicators for precise risk quantification.",
    stats: ["Basel Committee compliant", "Dynamic risk weights", "Portfolio optimization"],
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Leverage AI-driven predictive models to identify potential credit defaults early, with 15-25% higher accuracy than traditional scoring methods.",
    stats: ["15-25% accuracy boost", "Early warning systems", "Scenario modeling"],
  },
  {
    icon: Globe,
    image: marketIcon,
    title: "Australian Market Intelligence",
    description: "Real-time insights into Australian mortgage trends, interest rate movements, and regulatory changes. Track loan commitments, refinancing activity, and market dynamics.",
    stats: ["Live market data", "RBA rate tracking", "Competitive analysis"],
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Enterprise Risk Management Platform
          </h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive tools for modern mortgage origination and risk assessment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-glow transition-all duration-300 border-border bg-card/80 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  {feature.image ? (
                    <div className="w-16 h-16 rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
                      <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-accent shadow-md">
                      <feature.icon className="w-8 h-8 text-accent-foreground" />
                    </div>
                  )}
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{feature.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
                <ul className="space-y-2">
                  {feature.stats.map((stat, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {stat}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
