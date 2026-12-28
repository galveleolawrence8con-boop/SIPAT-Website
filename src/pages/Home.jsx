import useFragmentFocus from '../components/layout/useFragmentFocus.js'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import PhoneNavigation from '../components/layout/PhoneNavigation.jsx'
import Hero from '../sections/Hero.jsx'
import MarketCoverage from '../sections/MarketCoverage.jsx'
import ProductShowcase from '../sections/ProductShowcase.jsx'
import IntelligenceWorkflow from '../sections/IntelligenceWorkflow.jsx'
import CustomerSegments from '../sections/CustomerSegments.jsx'
import SubscriptionOverview from '../sections/SubscriptionOverview.jsx'

export default function Home() {
  useFragmentFocus()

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
      <PhoneNavigation />
    </>
  )
}
