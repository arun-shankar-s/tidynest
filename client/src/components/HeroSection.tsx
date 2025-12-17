import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/kerala_living_room_interior.png';

interface HeroSectionProps {
  onGetStarted?: () => void;
  onViewPortfolio?: () => void;
}

export default function HeroSection({ onGetStarted, onViewPortfolio }: HeroSectionProps) {
  return (
    <section id="home" className="min-h-screen pt-16">
      <div className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
        <div className="bg-primary flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-0 order-2 lg:order-1">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-4">
            TidyNest
            <br />
            Kerala
          </h1>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Professional Home Organization & Interior Design Studio
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={onGetStarted}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={onViewPortfolio}
              data-testid="button-view-portfolio"
            >
              View Portfolio
            </Button>
          </div>
          
          <div className="mt-16 max-w-xs">
            <div className="aspect-square bg-background/10 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face"
                alt="Interior Designer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        
        <div className="relative order-1 lg:order-2 min-h-[50vh] lg:min-h-0">
          <div className="absolute top-8 right-8 left-8 lg:left-16 bottom-8 lg:top-16 lg:right-16 lg:bottom-16 bg-card border border-border overflow-hidden">
            <img 
              src={heroImage}
              alt="Beautiful organized Kerala home interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
