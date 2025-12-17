import FloatingConsultTab from '../FloatingConsultTab';

export default function FloatingConsultTabExample() {
  return (
    <div className="h-screen bg-background relative">
      <FloatingConsultTab onClick={() => console.log('Consultation clicked')} />
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Check the right edge (desktop) or bottom right (mobile)</p>
      </div>
    </div>
  );
}
