import { Button } from '@/components/ui/button';
import kitchenImage from '@assets/generated_images/kerala_modular_kitchen_organized.png';
import bedroomImage from '@assets/generated_images/organized_bedroom_with_wardrobe.png';
import livingImage from '@assets/generated_images/living_room_storage_solutions.png';
import officeImage from '@assets/generated_images/organized_home_office_setup.png';
import childrenImage from "@assets/generated_images/organized_children's_room.png";
import traditionalImage from '@assets/generated_images/traditional_kerala_modern_organization.png';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
}

// todo: remove mock functionality - replace with real project data from API
const projects: Project[] = [
  {
    id: '1',
    title: 'Modern Kitchen Makeover',
    description: 'Complete modular kitchen organization for a Kochi apartment.',
    image: kitchenImage,
  },
  {
    id: '2',
    title: 'Serene Bedroom Suite',
    description: 'Wardrobe systems and bedroom organization in Thiruvananthapuram.',
    image: bedroomImage,
  },
  {
    id: '3',
    title: 'Living Room Transformation',
    description: 'Smart storage solutions for a compact living space.',
    image: livingImage,
  },
  {
    id: '4',
    title: 'Home Office Setup',
    description: 'Productive workspace design for remote professionals.',
    image: officeImage,
  },
  {
    id: '5',
    title: "Children's Paradise",
    description: 'Fun and functional room organization for kids.',
    image: childrenImage,
  },
  {
    id: '6',
    title: 'Heritage Home Revival',
    description: 'Traditional Kerala home with modern organization solutions.',
    image: traditionalImage,
  },
];

interface PortfolioSectionProps {
  onViewProject?: (projectId: string) => void;
  onViewAll?: () => void;
}

export default function PortfolioSection({ onViewProject, onViewAll }: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="py-20 bg-accent/20">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground text-center mb-16">
          Recent Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group" data-testid={`card-project-${project.id}`}>
              <div className="aspect-[4/3] overflow-hidden mb-4 bg-muted">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-3">{project.description}</p>
              <button 
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                onClick={() => onViewProject?.(project.id)}
                data-testid={`link-view-project-${project.id}`}
              >
                View Project
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            onClick={onViewAll}
            data-testid="button-view-all-projects"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
