import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_success_earning_image_5d31ddcd.png";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          4 Ways to Earn,<br />Unlimited Potential
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Join EarnHub and unlock multiple income streams through group buying, AI tools, e-commerce, and referral rewards
        </p>
        <div className="flex gap-4 justify-center">
          <Button 
            size="lg" 
            variant="default"
            data-testid="button-get-started"
            onClick={() => console.log('Get Started clicked')}
          >
            Get Started Now
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-learn-more"
            onClick={() => console.log('Learn More clicked')}
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
