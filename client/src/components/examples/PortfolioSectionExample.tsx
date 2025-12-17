import PortfolioSection from '../PortfolioSection';

export default function PortfolioSectionExample() {
  return (
    <PortfolioSection 
      onViewProject={(id) => console.log('View project:', id)}
      onViewAll={() => console.log('View all projects')}
    />
  );
}
