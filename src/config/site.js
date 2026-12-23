import { markets } from '../content/homepage.js'

export const site = {
  name: 'SIPAT',
  tagline: 'See What Matters.',
  owner: 'APTIVARA Technologies',
  destinations: {
    signIn: null,
    getStarted: null,
    subscriptionPlans: null,
    partnership: null,
    contact: null,
    support: null,
    socials: [],
  },
}

export const links = {
  home: { label: 'Home', href: '#top' },
  markets: { label: 'Markets', href: '#markets' },
  product: { label: 'Product', href: '#product' },
  workflow: { label: 'How It Works', href: '#how-it-works' },
  customers: { label: 'Who It’s For', href: '#customers' },
  subscriptions: { label: 'Pricing', href: '#subscriptions' },
  partnerships: { label: 'Partnerships', href: '#partnerships' },
}

export const primaryLinks = [
  { ...links.product, submenu: [links.workflow, links.customers] },
  { ...links.markets, submenu: markets.map(({ id, title }) => ({ label: title, href: `#${id}` })) },
  links.workflow,
  links.subscriptions,
  links.partnerships,
]

export const memberLinks = [
  { label: 'Sign In', href: site.destinations.signIn, variant: 'text' },
  { label: 'Get Started', href: site.destinations.getStarted, variant: 'primary' },
]

export const legacySections = {
  '#home': links.home.href,
  '#audience': links.customers.href,
  '#pricing': links.subscriptions.href,
}
