import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, DollarSign, Home, Users } from "lucide-react";

const insights = [
  {
    icon: TrendingDown,
    metric: "5.52%",
    label: "Average Mortgage Rate",
    change: "Down from 5.76%",
    trend: "down",
  },
  {
    icon: DollarSign,
    metric: "$87.7B",
    label: "Loan Commitments",
    change: "+2.0% quarterly growth",
    trend: "up",
  },
  {
    icon: Home,
    metric: "3.35%",
    label: "Expected Cash Rate",
    change: "By mid-2026",
    trend: "neutral",
  },
  {
    icon: Users,
    metric: "49%",
    label: "Refinancing Interest",
    change: "Australians considering",
    trend: "up",
  },
];

const MarketInsights = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Australian Market Pulse
          </h2>
          <p className="text-xl text-muted-foreground">
            Real-time insights and trends shaping the mortgage landscape in 2025
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.map((insight, index) => (
            <Card 
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border bg-card relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-accent opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity" />
              
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10">
                    <insight.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    insight.trend === 'up' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    insight.trend === 'down' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {insight.change}
                  </div>
                </div>
                <CardTitle className="text-3xl font-bold text-foreground">
                  {insight.metric}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base font-medium">
                  {insight.label}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-12 border-border bg-gradient-primary text-primary-foreground">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Navigate Market Volatility with Confidence</h3>
                <p className="opacity-90">
                  Our platform integrates live RBA rate data, APRA guidelines, and market intelligence 
                  to help you make informed lending decisions in a dynamic environment.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-1">30%</div>
                <div className="text-sm opacity-90">Lower Default Risk</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MarketInsights;
