import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarketCoverage from '../components/MarketCoverage'
import ProductShowcase from '../components/ProductShowcase'
import IntelligenceWorkflow from '../components/IntelligenceWorkflow'
import CustomerSegments from '../components/CustomerSegments'
import SubscriptionOverview from '../components/SubscriptionOverview'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <main>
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

export default Home
