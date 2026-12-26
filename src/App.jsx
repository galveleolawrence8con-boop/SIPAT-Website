import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Markets from './pages/Markets.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Pricing from './pages/Pricing.jsx'
import Partnerships from './pages/Partnerships.jsx'
import { links, publicPagePath } from './config/site.js'

const routes = {
  [links.product.href]: Product,
  [links.markets.href]: Markets,
  [links.workflow.href]: HowItWorks,
  [links.subscriptions.href]: Pricing,
  [links.partnerships.href]: Partnerships,
}

function App() {
  const path = publicPagePath(window.location.pathname)
  const Page = routes[path] ?? Home
  return <Page />
}

export default App
