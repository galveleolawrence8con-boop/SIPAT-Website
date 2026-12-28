import Icon from '../components/ui/Icon.jsx'
import { markets } from '../content/homepage.js'

export default function MarketCoverage() {
  return (
    <section className="market-strip" id="markets" aria-labelledby="markets-title" tabIndex={-1}>
      <div className="container">
        <h2 id="markets-title" className="sr-only">Market coverage</h2>
        <ul className="market-grid" role="list">
          {markets.map(({ id, icon, title, detail }) => (
            <li className="market-item" id={id} key={id} tabIndex={-1}>
              <div className="market-card-top">
                <Icon name={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
