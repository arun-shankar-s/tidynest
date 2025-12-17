import { MessageSquare } from 'lucide-react';

interface FloatingConsultTabProps {
  onClick?: () => void;
}

export default function FloatingConsultTab({ onClick }: FloatingConsultTabProps) {
  const handleClick = () => {
    onClick?.();
    const contactSection = document.querySelector('#contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-primary text-primary-foreground px-3 py-6 hidden lg:flex items-center gap-2 hover:bg-primary/90 transition-colors"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        data-testid="button-schedule-consultation"
      >
        <span className="text-sm font-medium tracking-wide">Schedule a Free Consultation</span>
      </button>
      
      <button
        onClick={handleClick}
        className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground px-4 py-3 lg:hidden flex items-center gap-2 rounded-md shadow-lg hover:bg-primary/90 transition-colors"
        data-testid="button-lets-chat"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-sm font-medium">Let's Chat!</span>
      </button>
    </>
  );
}
