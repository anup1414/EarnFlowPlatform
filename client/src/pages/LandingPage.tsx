import { useLocation } from "wouter";
import Hero from "@/components/Hero";
import EarningMethodsSection from "@/components/EarningMethodsSection";
import ReferralTierBreakdown from "@/components/ReferralTierBreakdown";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl">EarnHub</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button 
              variant="default"
              data-testid="button-nav-login"
              onClick={() => setLocation("/auth")}
            >
              Login
            </Button>
          </div>
        </div>
      </nav>

      <Hero />
      <EarningMethodsSection />
      <ReferralTierBreakdown />
      
      <section className="py-16 px-4 text-center bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Earning?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of successful entrepreneurs already earning through EarnHub
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            data-testid="button-cta-signup"
            onClick={() => setLocation("/auth")}
          >
            Sign Up Now - It's Free
          </Button>
        </div>
      </section>

      <footer className="py-8 px-4 border-t">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 EarnHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
