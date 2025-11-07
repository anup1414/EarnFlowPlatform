import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter Tier",
    range: "First 20 Referrals",
    commission: "₹2,000",
    perReferral: "per client",
    total: "₹40,000 Total",
    features: ["Quick Start Bonus", "Instant Payouts", "Dashboard Access"]
  },
  {
    name: "Growth Tier",
    range: "Next 80 Referrals",
    commission: "₹3,000",
    perReferral: "per client",
    total: "₹2,40,000 Total",
    features: ["Increased Commission", "Priority Support", "Advanced Analytics"],
    featured: true
  },
  {
    name: "Elite Tier",
    range: "100+ Referrals",
    commission: "₹5,000",
    perReferral: "per client",
    total: "Unlimited Earning",
    features: ["Maximum Commission", "VIP Support", "Exclusive Opportunities"]
  }
];

export default function ReferralTierBreakdown() {
  return (
    <section className="py-16 md:py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Referral Commission Tiers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your earnings grow as your network expands. Start earning ₹2k per referral today
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <Card 
              key={index}
              className={tier.featured ? "border-primary shadow-lg" : ""}
              data-testid={`card-tier-${index}`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="text-xs">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl mb-2">{tier.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{tier.range}</p>
                <div className="mt-4">
                  <div className="text-4xl font-bold text-primary">
                    {tier.commission}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {tier.perReferral}
                  </p>
                  <p className="text-xs text-muted-foreground font-semibold mt-2">
                    {tier.total}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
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
}
