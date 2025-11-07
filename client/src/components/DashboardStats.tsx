import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, ShoppingBag, IndianRupee } from "lucide-react";

//todo: remove mock functionality
const mockStats = [
  {
    title: "Total Earnings",
    value: "₹45,200",
    change: "+12.5%",
    icon: IndianRupee,
    trend: "up"
  },
  {
    title: "Active Referrals",
    value: "18",
    change: "+3 this week",
    icon: Users,
    trend: "up"
  },
  {
    title: "Products Sold",
    value: "127",
    change: "+8.2%",
    icon: ShoppingBag,
    trend: "up"
  },
  {
    title: "Next Tier",
    value: "2 away",
    change: "Growth Tier",
    icon: TrendingUp,
    trend: "neutral"
  }
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {mockStats.map((stat, index) => (
        <Card key={index} data-testid={`card-stat-${index}`}>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid={`text-value-${index}`}>
              {stat.value}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
