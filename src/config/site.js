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
  home: { label: 'Home', href: '/' },
  markets: { label: 'Markets', href: '/markets/' },
  product: { label: 'Product', href: '/product/' },
  workflow: { label: 'How It Works', href: '/how-it-works/' },
  customers: { label: 'Who It’s For', href: '/#customers' },
  subscriptions: { label: 'Pricing', href: '/pricing/' },
  partnerships: { label: 'Partnerships', href: '/partnerships/' },
}

export const marketLinks = markets.map(({ id, title }) => ({ label: title, href: `${links.markets.href}#${id}` }))

export const primaryLinks = [
  { ...links.product, submenu: [links.workflow, links.customers] },
  { ...links.markets, submenu: marketLinks },
  links.workflow,
  links.subscriptions,
  links.partnerships,
]

export const memberLinks = [
  { label: 'Sign In', href: site.destinations.signIn, variant: 'text' },
  { label: 'Get Started', href: site.destinations.getStarted, variant: 'primary' },
]

export const legacySections = {
  '#home': '#top',
  '#audience': '#customers',
  '#pricing': '#subscriptions',
}

export function publicPagePath(pathname) {
  return pathname.replace(/(?:\/index\.html|\/+)+$/, '') + '/'
}
