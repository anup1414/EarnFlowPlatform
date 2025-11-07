import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, ShoppingBag, IndianRupee } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";

export default function DashboardStats() {
  const { user } = useAuth();
  
  const { data: stats } = useQuery({
    queryKey: ["/api/users", user?.id, "stats"],
    enabled: !!user?.id,
  });

  const displayStats = [
    {
      title: "Total Earnings",
      value: stats?.totalEarnings ? `₹${parseFloat(stats.totalEarnings).toLocaleString()}` : "₹0",
      change: "Lifetime earnings",
      icon: IndianRupee,
      trend: "up"
    },
    {
      title: "Active Referrals",
      value: stats?.totalReferrals?.toString() || "0",
      change: `${stats?.currentTier || "Starter"} Tier`,
      icon: Users,
      trend: "up"
    },
    {
      title: "Products Ordered",
      value: stats?.totalOrders?.toString() || "0",
      change: "Total orders",
      icon: ShoppingBag,
      trend: "up"
    },
    {
      title: "Current Commission",
      value: stats?.currentCommission ? `₹${stats.currentCommission.toLocaleString()}` : "₹2,000",
      change: "Per referral",
      icon: TrendingUp,
      trend: "neutral"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {displayStats.map((stat, index) => (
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
