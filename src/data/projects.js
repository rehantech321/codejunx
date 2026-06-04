import neonDashboard from '../assets/projects/neon-dashboard.svg'
import auraLanding from '../assets/projects/aura-landing.svg'
import automationKit from '../assets/projects/automation-kit.svg'
import premiumUI from '../assets/projects/premium-ui.svg'

export const projects = [
  {
    id: 'neon-dashboard',
    title: 'Neon Analytics Dashboard',
    description:
      'A luxury-dark admin dashboard UI with animated charts, filtering, and polished micro-interactions.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    type: 'free',
    price: null,
    github: 'https://github.com/tremorlabs/tremor',
    demo: 'https://www.tremor.so/',
    image: neonDashboard,
  },
  {
    id: 'aura-landing',
    title: 'Aura Landing Page System',
    description:
      'A conversion-focused landing layout kit with section blocks, pricing styles, and responsive variants.',
    tags: ['React', 'UI Kit', 'Design System'],
    type: 'free',
    price: null,
    github: 'https://github.com/shadcn-ui/ui',
    demo: 'https://ui.shadcn.com/',
    image: auraLanding,
  },
  {
    id: 'automation-kit',
    title: 'Automation Toolkit (Pro)',
    description:
      'A premium workflow toolkit for creators: ready-made flows, templates, and performance-first UI patterns.',
    tags: ['Product', 'Templates', 'Growth'],
    type: 'paid',
    price: '$29',
    github: null,
    demo: 'https://gumroad.com/',
    image: automationKit,
  },
  {
    id: 'premium-ui',
    title: 'Premium Component Pack',
    description:
      'A high-end component pack with glow effects, motion presets, and reusable layouts for SaaS portfolios.',
    tags: ['Components', 'Motion', 'Tailwind'],
    type: 'paid',
    price: '$49',
    github: null,
    demo: 'https://buy.stripe.com/',
    image: premiumUI,
  },
]