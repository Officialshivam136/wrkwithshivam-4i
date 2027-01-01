export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  status: 'published' | 'coming-soon' | 'draft';
  /** Shown as the large flagship card above the project grid. */
  hero?: boolean;
  /** When a coming-soon project launches (ISO date with offset). Shows a live countdown on its card. */
  launchDate?: string;
  problem?: string;
  goal?: string;
  solution?: string;
  features?: string[];
  architecture?: string;
  screenshots?: string[];
  challenges?: string;
  implementation?: string;
  results?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'sunteck-realty',
    title: 'Sunteck Realty',
    category: 'Web Development',
    shortDescription:
      'Corporate website for Sunteck Realty — one of Mumbai\'s leading luxury real estate developers.',
    description:
      'Built the corporate website for Sunteck Realty, a publicly listed luxury real estate development company based in Mumbai. The website serves as the primary digital presence for the brand, showcasing their premium residential and commercial properties across Mumbai.',
    image: '/projects/sunteck-realty.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://www.sunteckindia.com/',
    featured: true,
    status: 'published',
    goal: 'Create a premium, conversion-focused corporate website that reflects the luxury positioning of the Sunteck Realty brand and drives property enquiries.',
    features: [
      'Responsive design optimized for all devices',
      'Property showcase with detailed project pages',
      'Lead generation forms and enquiry system',
      'SEO-optimized structure for real estate keywords',
      'Performance-focused build for fast page loads',
    ],
  },
  {
    id: '2',
    slug: 'urban-clapper',
    title: 'Urban Clapper',
    category: 'Full-Stack SaaS',
    shortDescription:
      'Live hyperlocal fashion pilot for discovering nearby shops and reserving a size for ₹99 before trying it in store.',
    description:
      'Urban Clapper helps shoppers discover clothing in nearby local shops within 5 km and hold any piece for ₹99 via UPI (deducted from the final price). Local shops get an instant online shelf without maintaining their own website, managed through monthly plans and per-booking commissions. Built as an installable PWA with dedicated shopper, shopkeeper, and admin panels.',
    image: '/projects/urban-clapper-new.png',
    technologies: ['Next.js 16', 'React 19', 'Supabase', 'PostGIS', 'Cloudflare Workers'],
    liveUrl: 'https://urban-clapper.urban-clapper.workers.dev/',
    githubUrl: 'https://github.com/Officialshivam136/Urban-Clapper',
    featured: true,
    status: 'published',
    goal: 'Give local clothing stores an effortless digital shelf while letting nearby shoppers browse real inventory and reserve pieces in seconds with zero-fee UPI bookings.',
    features: [
      'PostGIS nearby discovery with 3 km default radius, expandable to 5 km',
      'Press-and-hold ₹99 size reservation with manual UPI reconciliation',
      'Shopkeeper console for answering bookings, managing inventory and earnings',
      'Admin panel for bookings, shops, plans, refunds and payouts',
      'Mobile-first storefront with wishlist, notifications and installable PWA',
    ],
  },
  {
    id: '4',
    slug: 'medivault',
    title: 'MediVault',
    category: 'Full-Stack SaaS',
    shortDescription:
      'Patient health wallet and clinician workspace with consent-based record sharing, structured prescriptions, and clinic subscription billing.',
    description:
      'MediVault is a multi-platform healthcare platform featuring a Next.js web workspace, a Flutter patient mobile app, and a NestJS API backed by PostgreSQL. Patients control their medical records, medications, and scoped clinician access approvals, while verified clinicians issue structured prescriptions and clinics manage invoices and subscription plans.',
    image: '/projects/medivault.webp',
    technologies: ['Next.js', 'NestJS', 'Flutter', 'PostgreSQL'],
    liveUrl: 'https://medivault-preview.pages.dev/demo/',
    githubUrl: 'https://github.com/Officialshivam136/Medivault-Health-App.',
    featured: true,
    status: 'published',
    goal: 'Give patients full ownership over their health records while providing clinicians and clinics with a clean, verified workflow for consultations, prescriptions, and billing.',
    features: [
      'Patient health wallet for uploading records and tracking medications',
      'Granular consent requests to approve, deny or revoke clinician access',
      'Clinician workspace for verification, consultations and structured prescriptions',
      'Admin panel for clinician approvals, clinics and subscription plans',
      'Clinic billing with invoices, refunds and GST document workflows',
      'Cross-platform stack: Next.js web app, Flutter mobile app and NestJS API',
    ],
  },
  {
    id: '5',
    slug: 'vihara',
    title: 'Vihara',
    category: 'Full-Stack Web App',
    shortDescription:
      'Wedding vendor booking platform across Delhi NCR and Bijnor — pick a city and date, build a bundle, and book every vendor in one request.',
    description:
      'Vihara lets families plan an entire wedding in one place. Users pick their city and wedding date to see only available photographers, caterers, decorators, venues, makeup artists and more with upfront pricing, assemble a custom bundle, and submit one booking request. Includes a self-serve vendor portal and a full admin workspace for bookings, payment plans, invoices, GST, refunds and payouts.',
    image: '/projects/vihara.png',
    technologies: ['Python', 'JavaScript', 'PWA', 'Vercel'],
    liveUrl: 'https://vihara-in.vercel.app',
    githubUrl: 'https://github.com/Officialshivam136/Vihara',
    featured: true,
    status: 'published',
    goal: 'Simplify wedding vendor discovery by showing real date-based availability and transparent pricing across every service category in one bundle request.',
    features: [
      'Date and city availability search across all wedding vendor categories',
      'Custom bundle builder with upfront pricing and single-request checkout',
      'Booking tracker by ID with light/dark mode and installable PWA support',
      'Vendor onboarding portal for packages, photos and team approvals',
      'Admin operations dashboard for bookings, 20/50/30 payment plans, GST invoices and payouts',
    ],
  },
  {
    id: '6',
    slug: 'bmb-bijnor',
    title: 'Bikaner Misthan Bhandar',
    category: 'Web Development',
    shortDescription:
      'Full-stack e-commerce website for a traditional sweet shop in Bijnor — online menu, ordering system, and patron rewards program.',
    description:
      'Built a complete e-commerce website for Bikaner Misthan Bhandar (BMB), a beloved sweet shop in Civil Lines, Bijnor known for their pure desi ghee mithai and snacks. The site features an online menu with categorized sweets, a patron rewards loyalty program, promotional coupons, and a modern ordering experience — bringing a traditional local business into the digital age.',
    image: '/projects/bmb-bijnor.jpg',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    liveUrl: 'https://bmb-civil-lines-bijnor.vercel.app/',
    githubUrl: 'https://github.com/Officialshivam136/bmb-civil-lines-bijnor',
    featured: true,
    status: 'published',
    goal: 'Digitize a traditional Bijnor sweet shop with a modern e-commerce website that showcases their menu, enables online ordering, and builds customer loyalty through a VIP patron rewards system.',
    features: [
      'Categorized menu — Traditional Mithai, Kaju & Dry Fruits, Barfi & Milk Sweets, Laddu, Snacks & Chaat, Festive Gift Boxes',
      'VIP Patron Rewards program with order tracking and flat 10% discount',
      'Promotional offers and festive coupon system',
      'Responsive design optimized for mobile ordering',
      'Fast, SEO-optimized Next.js build deployed on Vercel',
      'Local business branding with premium visual design',
    ],
  },
  {
    id: '7',
    slug: 'voiceai-whatsapp-assistant',
    title: 'VoiceAI WhatsApp Assistant',
    category: 'AI Product',
    shortDescription:
      'One voice-powered assistant on WhatsApp that books your groceries, flights, trains and movies — all in a single chat.',
    description:
      'VoiceAI WhatsApp Assistant is an AI assistant that lives inside WhatsApp. Instead of juggling separate apps for groceries, flights, trains and movie tickets, you simply tell it what you need — by voice or text — and it handles the booking for you in one conversation. Currently in development.',
    image: '',
    technologies: ['Voice AI', 'WhatsApp', 'Automation'],
    featured: true,
    hero: true,
    launchDate: '2026-11-20T00:00:00+05:30', // 20 Nov 2026, 12:00 AM IST
    status: 'coming-soon',
    goal: 'Replace a phone full of booking apps with one assistant you can talk to on WhatsApp.',
    features: [
      'Voice and text requests, straight from WhatsApp',
      'Grocery orders in a single message',
      'Flight and train booking',
      'Movie ticket booking',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.status === 'published');
}
