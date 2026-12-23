import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { useEffect } from 'react'
import Hero from '../sections/Hero.jsx'
import MarketCoverage from '../sections/MarketCoverage.jsx'
import ProductShowcase from '../sections/ProductShowcase.jsx'
import IntelligenceWorkflow from '../sections/IntelligenceWorkflow.jsx'
import CustomerSegments from '../sections/CustomerSegments.jsx'
import SubscriptionOverview from '../sections/SubscriptionOverview.jsx'

export default function Home() {
  useEffect(() => {
    // A direct visit can request a fragment before React renders its target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <MarketCoverage />
        <ProductShowcase />
        <IntelligenceWorkflow />
        <CustomerSegments />
        <SubscriptionOverview />
      </main>
      <Footer />
    </>
  )
}
