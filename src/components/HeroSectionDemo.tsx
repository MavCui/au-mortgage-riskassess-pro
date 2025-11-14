import { HeroSection } from "@/components/ui/hero-section";
import { Icons } from "@/components/ui/icons";
import { Calculator } from "lucide-react";
import riskDashboardDemo from "@/assets/risk-dashboard-demo.jpg";

export function HeroSectionDemo() {
  return (
    <HeroSection
      badge={{
        text: "Professional Mortgage Risk Scorecard",
        action: {
          text: "Learn more",
          href: "#features",
        },
      }}
      title="Advanced Mortgage Risk Scorecard System"
      description="Professional-Grade PD/LGD/EAD Assessment with Macro-Economic Intelligence. Enhance your lending decisions with advanced ML-powered analytics and real-time market intelligence."
      actions={[
        {
          text: "Get Started",
          href: "/",
          variant: "hero",
        },
        {
          text: "View Calculator",
          href: "/calculator",
          variant: "accent",
          icon: <Calculator className="h-5 w-5" />,
        },
      ]}
      image={{
        src: riskDashboardDemo,
        alt: "Mortgage Risk Assessment Dashboard Preview",
      }}
    />
  );
}
