import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // todo: remove mock functionality - integrate with actual API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });
    
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
    });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="max-w-2xl mx-auto px-6 md:px-8">
        <h2 className="font-serif text-4xl md:text-5xl text-primary-foreground text-center mb-12">
          Let's Work Together
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-primary-foreground/80 text-sm">
                First Name *
              </Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="bg-transparent border-0 border-b border-primary-foreground/30 rounded-none text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0 focus-visible:border-primary-foreground"
                data-testid="input-first-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-primary-foreground/80 text-sm">
                Last Name *
              </Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="bg-transparent border-0 border-b border-primary-foreground/30 rounded-none text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0 focus-visible:border-primary-foreground"
                data-testid="input-last-name"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-primary-foreground/80 text-sm">
              Email *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-transparent border-0 border-b border-primary-foreground/30 rounded-none text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0 focus-visible:border-primary-foreground"
              data-testid="input-email"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-primary-foreground/80 text-sm">
              Subject
            </Label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="bg-transparent border-0 border-b border-primary-foreground/30 rounded-none text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0 focus-visible:border-primary-foreground"
              data-testid="input-subject"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-primary-foreground/80 text-sm">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="bg-transparent border-0 border-b border-primary-foreground/30 rounded-none text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0 focus-visible:border-primary-foreground resize-none"
              data-testid="input-message"
            />
          </div>
          
          <div className="pt-4">
            <Button 
              type="submit"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto min-w-[200px] bg-transparent border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10"
              disabled={isSubmitting}
              data-testid="button-submit-contact"
            >
              {isSubmitting ? 'Sending...' : 'Submit'}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
