# Technical Specifications Addendum
## Modest Fashion Showcase Website - Implementation Details

---

## TECHNICAL ARCHITECTURE OVERVIEW

### Frontend Framework & Libraries
```
Framework: Next.js 14+ (App Router)
UI Components: Shadcn/ui
Styling: Tailwind CSS
Animations: Framer Motion
Icons: Lucide React / Heroicons
Font Support: Next/font with Arabic font support
```

### Recommended Tech Stack

#### Core Dependencies
```json
{
  "next": "^14.0.0",
  "@radix-ui/react-*": "latest",
  "tailwindcss": "^3.4.0",
  "framer-motion": "^11.0.0",
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

#### Arabic/RTL Support
```json
{
  "next-intl": "^3.0.0",
  "rtlcss": "^4.0.0",
  "@formatjs/intl": "^2.0.0"
}
```

---

## UI COMPONENT SPECIFICATIONS

### 1. Layout Components

#### Header/Navigation
- **Fixed/Sticky positioning** with backdrop blur
- **Bilingual navigation** with language switcher
- **Mobile menu** with slide-in animation
- **Components**: Navigation Menu, Sheet (mobile), Button, Dropdown Menu

#### Footer
- **Multi-column layout** with social links
- **Newsletter subscription** component
- **RTL support** for Arabic version
- **Components**: Input, Button, Separator

### 2. Homepage Sections

#### Hero Section
```jsx
// Placeholder structure
<section className="relative min-h-[80vh]">
  <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background">
    {/* Hero image placeholder */}
  </div>
  <div className="relative z-10 container mx-auto">
    {/* Hero content */}
  </div>
</section>
```

#### Featured Collections Grid
- **Responsive grid** (1 col mobile, 2 col tablet, 3-4 col desktop)
- **Hover animations** with scale and shadow transitions
- **Lazy loading** for images
- **Components**: Card, AspectRatio, Badge

### 3. Product Gallery Components

#### Gallery Grid with Filters
```jsx
// Component structure
<div className="flex flex-col lg:flex-row gap-8">
  {/* Sidebar Filters */}
  <aside className="w-full lg:w-64">
    <Accordion type="multiple">
      {/* Filter categories */}
    </Accordion>
  </aside>

  {/* Product Grid */}
  <main className="flex-1">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Product cards */}
    </div>
  </main>
</div>
```

#### Product Card Component
- **Image carousel** or hover image swap
- **Quick view modal** functionality
- **Smooth animations** on interaction
- **Components**: Card, Carousel, Dialog, AspectRatio

### 4. Product Detail Page

#### Image Gallery
- **Main image** with zoom capability
- **Thumbnail navigation**
- **Mobile swipe support**
- **Components**: Carousel, Dialog (for fullscreen), Tabs

#### Product Information
- **Accordion** for details sections
- **Size guide modal**
- **Inquiry form integration**
- **Components**: Accordion, Tabs, Dialog, Form components

### 5. Contact/Inquiry Components

#### Inquiry Form
```jsx
// Shadcn Form components with validation
<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
    <FormField name="name" control={form.control} />
    <FormField name="email" control={form.control} />
    <FormField name="phone" control={form.control} />
    <FormField name="product" control={form.control} />
    <FormField name="message" control={form.control} />
    <Button type="submit">Send Inquiry</Button>
  </form>
</Form>
```

---

## ANIMATION SPECIFICATIONS

### 1. Scroll Animations
```jsx
// Framer Motion variants
const fadeInUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
```

### 2. Page Transitions
```jsx
// Smooth page transitions
const pageVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 }
};
```

### 3. Micro-interactions
- Button hover states with scale
- Card lift on hover
- Smooth accordion expansions
- Loading skeletons for content

---

## ARABIC DESIGN IMPLEMENTATION

### 1. Typography System
```css
/* Arabic fonts */
@import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');

/* Font variables */
:root {
  --font-arabic-primary: 'Noto Naskh Arabic', serif;
  --font-arabic-decorative: 'Amiri', serif;
  --font-english: 'Inter', sans-serif;
}
```

### 2. RTL Layout Support
```jsx
// Layout wrapper component
function LayoutWrapper({ children, locale }) {
  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {children}
    </div>
  );
}
```

### 3. Decorative Elements
```jsx
// Islamic pattern component
<div className="absolute inset-0 opacity-5">
  <svg className="w-full h-full" pattern="geometric-islamic">
    {/* SVG pattern */}
  </svg>
</div>
```

---

## PERFORMANCE OPTIMIZATION

### 1. Image Optimization
```jsx
// Next.js Image component with placeholder
<Image
  src="/placeholder-abaya.jpg"
  alt="Abaya"
  width={800}
  height={1200}
  placeholder="blur"
  blurDataURL={shimmerBase64}
  className="object-cover"
/>
```

### 2. Code Splitting
- Route-based splitting with Next.js
- Lazy loading for heavy components
- Dynamic imports for modals

### 3. Caching Strategy
```javascript
// API route caching
export const revalidate = 3600; // Revalidate every hour
```

---

## RESPONSIVE DESIGN BREAKPOINTS

```css
/* Tailwind default breakpoints */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet portrait */
lg: 1024px  /* Tablet landscape */
xl: 1280px  /* Desktop */
2xl: 1536px /* Large desktop */
```

### Mobile-First Approach
- Touch-optimized interfaces
- Simplified navigation
- Performance priority
- Optimized images for mobile

---

## PLACEHOLDER CONTENT STRUCTURE

### Image Placeholders
```
/public/placeholders/
├── hero-banner.jpg (1920x1080)
├── collection-1.jpg (800x1000)
├── collection-2.jpg (800x1000)
├── collection-3.jpg (800x1000)
├── product-1.jpg (800x1200)
├── product-2.jpg (800x1200)
├── about-banner.jpg (1920x800)
└── pattern-islamic.svg
```

### Sample Product Data
```json
{
  "products": [
    {
      "id": "1",
      "name": "Elegant Black Abaya",
      "nameAr": "عباية سوداء أنيقة",
      "description": "Luxurious flowing abaya with delicate embroidery",
      "price": "299",
      "images": ["/placeholder-1.jpg", "/placeholder-2.jpg"],
      "category": "formal",
      "sizes": ["S", "M", "L", "XL"],
      "fabric": "Premium Crepe",
      "care": "Dry clean only"
    }
  ]
}
```

---

## ACCESSIBILITY FEATURES

### WCAG 2.1 AA Compliance
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Sufficient color contrast

### Screen Reader Support
```jsx
<button aria-label="Open navigation menu" aria-expanded={isOpen}>
  <span className="sr-only">Menu</span>
  <MenuIcon />
</button>
```

---

## DEPLOYMENT CONFIGURATION

### Vercel Deployment
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

### Environment Variables
```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password
```

---

## FUTURE E-COMMERCE PREPARATION

### Database Schema (Preliminary)
```sql
-- Products table structure
CREATE TABLE products (
  id UUID PRIMARY KEY,
  name VARCHAR(255),
  name_ar VARCHAR(255),
  slug VARCHAR(255) UNIQUE,
  description TEXT,
  price DECIMAL(10, 2),
  category_id UUID,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Future additions:
-- inventory, orders, customers, payments
```

### Payment Gateway Preparation
- Stripe integration ready
- Regional payment methods support
- Multi-currency support
- Tax calculation system

---

## TESTING REQUIREMENTS

### Testing Checklist
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] Mobile device testing (iOS, Android)
- [ ] RTL layout testing
- [ ] Form validation testing
- [ ] Performance testing (Lighthouse)
- [ ] Accessibility testing
- [ ] Arabic content display
- [ ] Animation performance
- [ ] Image loading optimization

---

*This technical specification serves as a comprehensive guide for implementing the modest fashion showcase website with all required features and future scalability in mind.*