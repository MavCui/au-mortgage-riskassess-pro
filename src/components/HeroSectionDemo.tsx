import { HeroSection } from "@/components/ui/hero-section";
import { Icons } from "@/components/ui/icons";
import riskDashboardDemo from "@/assets/risk-dashboard-demo.jpg";

export function HeroSectionDemo() {
  return (
    <HeroSection
      badge={{
        text: "Australian Mortgage Risk Intelligence",
        action: {
          text: "Learn more",
          href: "#features",
        },
      }}
      title="Data-Driven Home Loan Risk Assessment"
      description="Advanced ML-powered credit scoring and risk modeling platform. Enhance your lending decisions with predictive analytics, PD/LGD modeling, and real-time market intelligence."
      actions={[
        {
          text: "Get Started",
          href: "#demo",
          variant: "hero",
        },
        {
          text: "View GitHub",
          href: "https://github.com",
          variant: "accent",
          icon: <Icons.gitHub className="h-5 w-5" />,
        },
      ]}
      image={{
        src: riskDashboardDemo,
        alt: "Mortgage Risk Assessment Dashboard Preview",
      }}
    />
  );
}
