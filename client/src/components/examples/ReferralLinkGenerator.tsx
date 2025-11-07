import ReferralLinkGenerator from '../ReferralLinkGenerator';
import { Toaster } from "@/components/ui/toaster";

export default function ReferralLinkGeneratorExample() {
  return (
    <div className="p-6 bg-background">
      <ReferralLinkGenerator />
      <Toaster />
    </div>
  );
}
