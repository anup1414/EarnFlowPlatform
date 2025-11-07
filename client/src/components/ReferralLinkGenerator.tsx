import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";

export default function ReferralLinkGenerator() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const referralLink = user?.referralCode 
    ? `${window.location.origin}/auth?ref=${user.referralCode}`
    : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    toast({
      title: "Link Copied!",
      description: "Your referral link has been copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Join EarnHub",
        text: "Join me on EarnHub and start earning through multiple income streams!",
        url: referralLink,
      }).catch(() => {
        toast({
          title: "Share",
          description: "Use the copy button to share your link",
        });
      });
    } else {
      toast({
        title: "Share your link",
        description: "Copy and share this link with your friends",
      });
    }
  };

  return (
    <Card data-testid="card-referral-link">
      <CardHeader>
        <CardTitle>Your Referral Link</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input 
            value={referralLink} 
            readOnly 
            className="font-mono text-sm"
            data-testid="input-referral-link"
          />
          <Button 
            variant="outline" 
            size="icon"
            onClick={handleCopy}
            data-testid="button-copy-link"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Link
          </Button>
        </div>
        
        <div className="pt-2 border-t">
          <p className="text-sm text-muted-foreground">
            Share this link with friends and earn ₹2,000-₹5,000 for each person who joins!
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Your code: <span className="font-mono font-semibold text-foreground">{user?.referralCode}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
