import { Button } from '@/components/ui/button';
import { LayoutGrid, Maximize2, Hammer } from 'lucide-react';

interface Service {
  id: string;
  icon: typeof LayoutGrid;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 'conceptual',
    icon: LayoutGrid,
    title: 'Conceptual Development',
    description: 'We create custom organization concepts tailored to your Kerala home, blending traditional aesthetics with modern functionality.',
  },
  {
    id: 'spatial',
    icon: Maximize2,
    title: 'Spatial Planning',
    description: 'Expert space planning to maximize every corner of your home, from compact apartments to spacious villas.',
  },
  {
    id: 'construction',
    icon: Hammer,
    title: 'Construction Management',
    description: 'Full project management for custom storage solutions, wardrobes, and organizational systems installation.',
  },
];

interface ServicesSectionProps {
  onBookService?: (serviceId: string) => void;
}

export default function ServicesSection({ onBookService }: ServicesSectionProps) {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center mb-16">
          Our Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div key={service.id} className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 border border-primary/30 flex items-center justify-center bg-accent/20">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Button 
                  variant="default"
                  size="sm"
                  onClick={() => onBookService?.(service.id)}
                  data-testid={`button-book-${service.id}`}
                >
                  Book Now
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
