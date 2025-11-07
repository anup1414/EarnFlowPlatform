import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Zap, Store, Users } from "lucide-react";

const earningMethods = [
  {
    icon: ShoppingCart,
    title: "Group Buying",
    description: "Buy products at wholesale prices and sell at retail. Maximum profit margins on every deal.",
    color: "text-blue-500"
  },
  {
    icon: Zap,
    title: "AI Tools Reselling",
    description: "Get premium AI tools worth ₹5k-₹20k at just ₹200-₹300. Resell for ₹500-₹1000 profit.",
    color: "text-purple-500"
  },
  {
    icon: Store,
    title: "E-Commerce",
    description: "Access our complete product catalog. List and sell anything without inventory hassles.",
    color: "text-green-500"
  },
  {
    icon: Users,
    title: "Referral Rewards",
    description: "Earn ₹2k-₹5k per referral with tiered commissions. Your network is your net worth.",
    color: "text-orange-500"
  }
];

export default function EarningMethodsSection() {
  return (
    <section className="py-16 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            4 Powerful Income Streams
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diversify your earnings with multiple revenue channels designed for maximum profitability
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {earningMethods.map((method, index) => (
            <Card 
              key={index} 
              className="hover-elevate"
              data-testid={`card-earning-${index}`}
            >
              <CardHeader>
                <method.icon className={`w-12 h-12 mb-4 ${method.color}`} />
                <CardTitle className="text-xl">{method.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {method.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
