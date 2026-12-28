import small from '../../assets/images/product-showcase-640.webp'
import medium from '../../assets/images/product-showcase-1000.webp'
import large from '../../assets/images/product-showcase-1672.webp'
import sceneSmall from '../../assets/images/product-scene-1120.webp'
import sceneMedium from '../../assets/images/product-scene-1600.webp'
import sceneLarge from '../../assets/images/product-scene-2042.webp'

export default function ProductVisual({ loading = 'lazy', scene = false }) {
  return (
    <figure className={scene ? 'product-scene' : 'device-preview'}>
      <picture>
        {scene && (
          <source media="(min-width: 58rem)" sizes="min(100vw, 128rem)" width="2042" height="770"
            srcSet={`${sceneSmall} 1120w, ${sceneMedium} 1600w, ${sceneLarge} 2042w`} />
        )}
        <img src={medium} srcSet={`${small} 640w, ${medium} 1000w, ${large} 1672w`}
          sizes={scene ? 'min(100vw, 56rem)' : '(min-width: 58rem) min(63vw, 56rem), min(95vw, 56rem)'}
          width="1672" height="941" loading={loading} decoding="async"
          fetchPriority={loading === 'eager' ? 'high' : undefined}
          alt="Laptop with an illustrative EUR/USD research dashboard and sample data, alongside a phone showing a Forex scanner." />
      </picture>
    </figure>
  )
}
