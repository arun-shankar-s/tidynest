import { SiFacebook, SiInstagram, SiWhatsapp } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 border-2 border-primary flex items-center justify-center flex-shrink-0">
              <div className="w-5 h-5 bg-primary/30 border border-primary"></div>
            </div>
            <div>
              <span className="text-sm font-medium tracking-wider text-foreground">TIDYNEST</span>
              <span className="block text-xs tracking-widest text-muted-foreground">KERALA</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Address</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              123 MG Road, Ernakulam<br />
              Kochi, Kerala 682011
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Mail: hello@tidynestkerala.com<br />
              Phone: +91 484 123 4567
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Socials</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="WhatsApp"
                data-testid="link-whatsapp"
              >
                <SiWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            2025 TidyNest Kerala. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
