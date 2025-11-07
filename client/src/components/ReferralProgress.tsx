import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";

export default function ReferralProgress() {
  const { user } = useAuth();
  
  const { data: stats } = useQuery({
    queryKey: ["/api/users", user?.id, "stats"],
    enabled: !!user?.id,
  });

  const currentReferrals = stats?.totalReferrals || 0;
  const currentTier = stats?.currentTier || "Starter";
  const nextTier = stats?.nextTier || "Growth";
  const nextTierThreshold = stats?.nextTierThreshold || 20;
  const currentCommission = stats?.currentCommission || 2000;
  const nextCommission = stats?.nextCommission || 3000;

  const progress = (currentReferrals / nextTierThreshold) * 100;
  const remaining = nextTierThreshold - currentReferrals;

  return (
    <Card data-testid="card-referral-progress">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle>Referral Tier Progress</CardTitle>
        <Badge variant="secondary" data-testid="badge-current-tier">
          {currentTier} Tier
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Current Progress</span>
            <span className="font-semibold" data-testid="text-progress">
              {currentReferrals} / {nextTierThreshold} Referrals
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Current Commission</p>
            <p className="text-2xl font-bold text-primary" data-testid="text-current-commission">
              ₹{currentCommission.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Next Tier Commission</p>
            <p className="text-2xl font-bold text-green-600" data-testid="text-next-commission">
              ₹{nextCommission.toLocaleString()}
            </p>
          </div>
        </div>
        
        {remaining > 0 && (
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground">
              Just <span className="font-semibold text-foreground">{remaining} more referrals</span> to unlock {nextTier} Tier and earn ₹{(nextCommission - currentCommission).toLocaleString()} more per client!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
