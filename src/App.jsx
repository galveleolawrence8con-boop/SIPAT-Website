import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Markets from './pages/Markets.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Pricing from './pages/Pricing.jsx'
import Partnerships from './pages/Partnerships.jsx'

const routes = {
  '/product': Product,
  '/markets': Markets,
  '/how-it-works': HowItWorks,
  '/pricing': Pricing,
  '/partnerships': Partnerships,
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = routes[path] ?? Home
  return <Page />
}

export default App
