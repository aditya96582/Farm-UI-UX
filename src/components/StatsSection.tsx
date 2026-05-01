import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Zap, Shield } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "25%",
    label: "Average Yield Increase",
    description: "Farmers using our AI insights"
  },
  {
    icon: Users,
    value: "10,000+",
    label: "Active Farmers",
    description: "Across 500+ villages"
  },
  {
    icon: Zap,
    value: "30%",
    label: "Water Savings",
    description: "With smart irrigation"
  },
  {
    icon: Shield,
    value: "99.8%",
    label: "Uptime Reliability",
    description: "24/7 system availability"
  }
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Driving Agricultural Success
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Real results from farmers who trust our technology platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="text-center py-8">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-white/20">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-white/70">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;