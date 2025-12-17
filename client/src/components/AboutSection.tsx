import aboutImage from '@assets/generated_images/modern_organized_kitchen_interior.png';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-accent/30">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center mb-12">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">About</h2>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          At TidyNest Kerala, we believe that an organized home is the foundation of a peaceful life. 
          Our team of expert organizers and interior designers work together to transform Kerala homes 
          into functional, beautiful spaces that reflect your lifestyle and cultural heritage.
        </p>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mt-4">
          With years of experience serving families across Kerala, we understand the unique challenges 
          of organizing homes in our tropical climate. From traditional nalukettu homes to modern apartments, 
          we bring innovative solutions tailored to your needs.
        </p>
      </div>
      
      <div className="w-full max-w-6xl mx-auto px-6 md:px-8">
        <div className="aspect-[21/9] overflow-hidden">
          <img 
            src={aboutImage}
            alt="Modern organized kitchen interior"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
