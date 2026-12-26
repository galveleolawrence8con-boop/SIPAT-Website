import small from '../../assets/images/product-showcase-640.webp'
import medium from '../../assets/images/product-showcase-1000.webp'
import large from '../../assets/images/product-showcase-1672.webp'

export default function ProductVisual({ sizes, loading = 'lazy' }) {
  return (
    <figure className="device-preview">
      <img src={medium} srcSet={`${small} 640w, ${medium} 1000w, ${large} 1672w`} sizes={sizes}
        width="1672" height="941" loading={loading} decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : undefined}
        alt="Laptop with an illustrative EUR/USD chart, four research factors, AI Insights and research sources, alongside a phone showing a Forex scanner." />
      <figcaption>Illustrative product visualization. Not live market data.</figcaption>
    </figure>
  )
}
