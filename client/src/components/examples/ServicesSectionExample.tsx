import ServicesSection from '../ServicesSection';

export default function ServicesSectionExample() {
  return <ServicesSection onBookService={(id) => console.log('Book service:', id)} />;
}
