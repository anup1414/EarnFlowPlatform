import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockReferralLink = "https://earnhub.app/ref/USER123ABC";

export default function ReferralLinkGenerator() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(mockReferralLink);
    setCopied(true);
    toast({
      title: "Link Copied!",
      description: "Your referral link has been copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    console.log('Share clicked');
    toast({
      title: "Share Options",
      description: "Share your referral link on social media",
    });
  };

  return (
    <Card data-testid="card-referral-link">
      <CardHeader>
        <CardTitle>Your Referral Link</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input 
            value={mockReferralLink} 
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
        </div>
      </CardContent>
    </Card>
  );
}
