import Icon from '../components/ui/Icon.jsx'
import ProductVisual from '../components/ui/ProductVisual.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links } from '../config/site.js'
import { productCapabilities } from '../content/homepage.js'

export default function ProductShowcase() {
  return (
    <section className="product" id="product" aria-labelledby="product-title" tabIndex={-1}>
      <div className="container product-layout">
        <SectionHeading id="product-title" label="The SIPAT Intelligence" title="A clearer view of market factors.">
          Compare fundamental, technical, institutional, sentiment and economic factors in one research view.
        </SectionHeading>
        <ul className="check-list" role="list">
          {productCapabilities.map((capability) => (
            <li key={capability}><Icon name="check" />{capability}</li>
          ))}
        </ul>
        <a className="section-link preview-link" href={links.product.href}>
          Explore SIPAT's research tools <Icon name="arrow" />
        </a>
      </div>
      <ProductVisual scene />
    </section>
  )
}
