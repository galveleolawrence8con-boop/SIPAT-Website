import Icon from '../components/ui/Icon.jsx'
import ProductVisual from '../components/ui/ProductVisual.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { productCapabilities } from '../content/homepage.js'

export default function ProductShowcase() {
  return (
    <section className="section-pad product" id="product" aria-labelledby="product-title" tabIndex={-1}>
      <div className="container product-layout">
        <div>
          <SectionHeading id="product-title" label="The SIPAT Intelligence" title="A Complete Market View in One Platform.">
            Bring together fundamental, technical, institutional, sentiment and economic data with AI-assisted interpretation.
          </SectionHeading>
          <ul className="check-list" role="list">
            {productCapabilities.map((capability) => (
              <li key={capability}><Icon name="check" />{capability}</li>
            ))}
          </ul>
        </div>
        <ProductVisual sizes="(min-width: 54rem) min(55vw, 50rem), min(90vw, 50rem)" />
      </div>
    </section>
  )
}
