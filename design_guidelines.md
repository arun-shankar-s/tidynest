# Design Guidelines: TidyNest Kerala - Professional Home Organization & Interior Design

## Design Approach
**Reference-Based Approach**: Drawing inspiration from the Aura Boutique template aesthetic - sophisticated, clean, and service-oriented. The design balances professional credibility with approachable warmth suitable for Kerala's home organization market.

**Core Design Principles**:
- Elegant simplicity with purposeful whitespace
- Image-forward storytelling showcasing transformations
- Trust-building through clear service presentation
- Local market appeal with Kerala-appropriate imagery

---

## Typography Hierarchy

**Font Selection**: Use Google Fonts
- **Primary (Headings)**: Playfair Display or Cormorant Garamond (elegant serif)
- **Secondary (Body)**: Inter or Work Sans (clean sans-serif)

**Typography Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl lg:text-5xl, font-semibold
- Subsection Titles: text-xl md:text-2xl, font-medium
- Service/Card Titles: text-lg md:text-xl, font-semibold
- Body Text: text-base, font-normal, leading-relaxed
- Small Text/Captions: text-sm, font-light

---

## Layout System

**Spacing Primitives**: Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24, 32**

**Section Padding**: 
- Mobile: py-12 to py-16
- Desktop: py-20 to py-32

**Container Strategy**:
- Full-width sections: w-full with max-w-7xl mx-auto px-6 md:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy sections: max-w-4xl mx-auto

---

## Component Library

### Navigation
- Sticky header with backdrop blur
- Logo left-aligned, navigation items center/right
- Menu items: Home, Services, Portfolio, About, Contact
- CTA button: "Schedule Consultation" (primary action)
- Mobile: Hamburger menu with slide-in drawer

### Hero Section (Split-Screen Design)
- **Layout**: Two-column grid (lg:grid-cols-2)
- **Left Column**: Company branding, headline, subheadline, dual CTAs ("Get Started" primary, "View Portfolio" secondary with blur background)
- **Right Column**: Full-height lifestyle image showcasing organized Kerala home
- Height: min-h-screen on desktop, stacked on mobile
- Spacing between CTAs: gap-4

### About Section
- Full-width background image with dark overlay (opacity-60)
- Centered text content with max-w-3xl
- Company story with 2-3 paragraphs
- "Learn More" CTA

### Services Showcase
- Three-column grid (grid-cols-1 md:grid-cols-3)
- Each card: Icon (top), title, description, "Book Now" button
- Services: Home Organization, Space Planning, Decluttering Solutions
- Card styling: Subtle border, padding p-8, hover lift effect
- Icons: Use Heroicons (home, squares-2x2, sparkles)

### Portfolio Grid
- Six project cards in 2-column mobile, 3-column desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each card: Project image, title overlay on hover, brief description, "View Details" link
- Project categories: Kitchen Organization, Bedroom Makeovers, Living Spaces, Storage Solutions, Home Office, Wardrobe Systems

### Contact Section ("Let's Work Together")
- Two-column layout (lg:grid-cols-2)
- **Left**: Contact form with fields: First Name, Last Name, Email, Phone, Service Interest (dropdown), Message
- **Right**: Contact information, office hours, address in Kerala, map placeholder
- Form button: "Send Message" (full-width, primary style)

### Floating Consultation Tab
- Fixed right edge: fixed right-0 top-1/2 -translate-y-1/2
- Vertical text rotation: transform rotate-90
- Text: "Schedule Free Consultation"
- Background with subtle shadow

### Footer
- Three-column layout (grid-cols-1 md:grid-cols-3)
- **Column 1**: Company info, tagline
- **Column 2**: Quick links (Services, Portfolio, About, Contact, Privacy Policy)
- **Column 3**: Contact details, social media icons (Instagram, Facebook, WhatsApp)
- Bottom bar: Copyright, designed by credit
- Background: Subtle contrast from main content

---

## Images

**Hero Section**:
- Large hero image: Beautifully organized Kerala home interior (living room or kitchen)
- Modern, aspirational yet locally relevant
- Natural lighting, warm tones

**About Section**:
- Full-width background: Team at work or satisfied client in organized space
- Kerala-specific architectural elements visible

**Portfolio Cards** (6 images):
1. Organized modular kitchen with Kerala-style touches
2. Minimalist bedroom with wardrobe systems
3. Living room with smart storage solutions
4. Home office setup
5. Children's room organization
6. Traditional Kerala home with modern organization

**Service Cards**:
- Use icons only, no images in cards for clean look

---

## Design Distinctions

**Unique Elements**:
- Split-screen hero instead of traditional centered layout
- Floating consultation tab for persistent CTA visibility
- Image overlays with text in About section (not standard card pattern)
- Service cards with icon-first approach, generous padding
- Portfolio with hover-reveal details instead of static cards

**Accessibility**:
- Form labels clearly visible
- Sufficient color contrast throughout
- Touch-friendly button sizes (min h-12)
- Skip navigation link for screen readers

**Performance Considerations**:
- Lazy load portfolio images
- Optimize hero image for different viewports
- Use WebP format with fallbacks

---

This design creates a premium, trustworthy presence for TidyNest while maintaining local relevance for the Kerala market through imagery and content positioning.