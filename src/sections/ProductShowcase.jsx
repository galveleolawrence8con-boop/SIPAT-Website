import { useRef, useState } from 'react'
import Icon from '../components/ui/Icon.jsx'
import ProductVisual from '../components/ui/ProductVisual.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links } from '../config/site.js'
import { productCapabilities } from '../content/homepage.js'
import { analyticalFactors } from '../content/pages.js'

const showcaseTabs = [
  {
    id: 'preview',
    label: 'Product Preview',
    title: 'A clearer view of market factors.',
    description: 'Bring market research together in one contextual view.',
  },
  {
    id: 'scanner',
    label: 'Forex Scanner',
    title: 'Explore Forex coverage.',
    description: 'SIPAT’s initial Forex focus covers major, minor, and exotic currency pair categories.',
    details: ['Major pairs', 'Minor pairs', 'Exotic pairs'],
  },
  {
    id: 'factors',
    label: 'Factor Detail',
    title: 'Understand what shapes the view.',
    description: 'See the five perspectives SIPAT uses to organize market evidence.',
    details: analyticalFactors.map(({ title }) => title),
  },
]

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('preview')
  const tabRefs = useRef([])

  function handleTabKeyDown(event, index) {
    let nextIndex
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % showcaseTabs.length
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + showcaseTabs.length) % showcaseTabs.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = showcaseTabs.length - 1
    if (nextIndex === undefined) return

    event.preventDefault()
    setActiveTab(showcaseTabs[nextIndex].id)
    tabRefs.current[nextIndex].focus()
  }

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
        <div className="product-tabs">
          <div className="product-tab-list" role="tablist" aria-label="Product showcase views">
            {showcaseTabs.map(({ id, label }, index) => (
              <button key={id} ref={(element) => { tabRefs.current[index] = element }}
                id={`product-tab-${id}`} type="button" role="tab" aria-selected={activeTab === id}
                aria-controls={`product-panel-${id}`} tabIndex={activeTab === id ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}>
                {label}
              </button>
            ))}
          </div>
          <div className="product-tab-panels">
            {showcaseTabs.map(({ id, label, title, description, details }) => (
              <div key={id} id={`product-panel-${id}`} className="product-tab-panel"
                role="tabpanel" aria-labelledby={`product-tab-${id}`} tabIndex={activeTab === id ? 0 : -1}
                hidden={activeTab !== id}>
                <p className="product-tab-kicker">{label}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {details && (
                  <ul className="product-tab-details" role="list">
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
        <a className="section-link preview-link" href={links.product.href}>
          Explore SIPAT's research tools <Icon name="arrow" />
        </a>
      </div>
      <ProductVisual scene />
    </section>
  )
}
