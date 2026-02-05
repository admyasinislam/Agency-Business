import { Product, SiteContent } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nebula UI Kit',
    description: 'A comprehensive dark-mode UI kit for SaaS applications. Includes over 500 components.',
    price: 49.00,
    category: 'UI Kit',
    image: 'https://picsum.photos/800/600?random=1',
    rating: 4.8,
    features: ['500+ Components', 'Figma & React Ready', 'Dark Mode Optimized', 'Lifetime Updates']
  },
  {
    id: '2',
    name: 'Agency Pro Template',
    description: 'The ultimate Next.js template for digital agencies looking to scale. SEO optimized.',
    price: 79.00,
    category: 'Template',
    image: 'https://picsum.photos/800/600?random=2',
    rating: 4.9,
    features: ['Next.js 14', 'Tailwind CSS', 'Blog Integration', 'Case Study Layouts']
  },
  {
    id: '3',
    name: 'Minimalist Icon Pack',
    description: '2000+ vector icons designed for clarity and minimalism.',
    price: 29.00,
    category: 'Icon Set',
    image: 'https://picsum.photos/800/600?random=3',
    rating: 4.6,
    features: ['SVG & PNG', '3 Weights', 'Figma File', 'License for Commercial Use']
  },
  {
    id: '4',
    name: 'React Mastery Course',
    description: 'From zero to hero in React. Covers Hooks, Context, Redux, and Performance.',
    price: 129.00,
    category: 'Course',
    image: 'https://picsum.photos/800/600?random=4',
    rating: 5.0,
    features: ['20 Hours Video', 'Project Based', 'Code Reviews', 'Certificate']
  },
  {
    id: '5',
    name: 'SEO Audit Tool',
    description: 'Automated SEO auditing software for small businesses.',
    price: 199.00,
    category: 'Software',
    image: 'https://picsum.photos/800/600?random=5',
    rating: 4.2,
    features: ['One-click Audit', 'PDF Reports', 'Competitor Analysis', 'Cloud Hosted']
  },
  {
    id: '6',
    name: 'E-commerce Starter',
    description: 'Get your store running in minutes with this Shopify-compatible theme.',
    price: 59.00,
    category: 'Template',
    image: 'https://picsum.photos/800/600?random=6',
    rating: 4.5,
    features: ['Mobile First', 'High Conversion', 'Multi-language', '24/7 Support']
  },
  {
    id: '7',
    name: '3D Shapes Bundle',
    description: 'High-resolution abstract 3D shapes for modern web design.',
    price: 39.00,
    category: 'UI Kit',
    image: 'https://picsum.photos/800/600?random=7',
    rating: 4.7,
    features: ['4K Resolution', 'Transparent PNG', 'Blender Files', 'Trendy Colors']
  },
  {
    id: '8',
    name: 'Dashboard Analytics',
    description: 'Visualize your data with this powerful admin dashboard template.',
    price: 69.00,
    category: 'Template',
    image: 'https://picsum.photos/800/600?random=8',
    rating: 4.6,
    features: ['Chart.js Integrated', 'Light/Dark Theme', 'Responsive', 'Clean Code']
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Freelance Designer",
    content: "PixelForge assets saved me countless hours on my last project. The quality is unmatched.",
    image: "https://picsum.photos/100/100?random=20"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "CTO @ TechFlow",
    content: "The Nebula UI Kit is a game changer for our internal tools. Highly recommended.",
    image: "https://picsum.photos/100/100?random=21"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Frontend Dev",
    content: "I learned more from the React Mastery Course than I did in 4 years of college.",
    image: "https://picsum.photos/100/100?random=22"
  }
];

export const INITIAL_CONTENT: SiteContent = {
  heroTitle: 'Build Better Products Faster',
  heroSubtitle: 'Discover a curated collection of high-quality UI kits, templates, and software tools designed to elevate your creative workflow.',
  heroButtonText: 'Browse Shop',
  aboutMissionTitle: 'Our Mission',
  aboutMissionText: "We believe that great software shouldn't require reinventing the wheel every time. By providing production-ready UI kits, robust templates, and educational resources, we help agencies and freelancers skip the repetitive setup and focus on what makes their products unique."
};
