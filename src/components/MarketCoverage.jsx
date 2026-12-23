const markets = [
  { icon: '↗', name: 'Forex', detail: 'Major, Minor, Exotic' },
  { icon: '▥', name: 'Equities', detail: 'Local & Global Stocks' },
  { icon: '⌁', name: 'Indices', detail: 'Global Market Indices' },
  { icon: '♧', name: 'Commodities', detail: 'Gold, Oil, Metals & More' },
  { icon: '₿', name: 'Crypto', detail: 'Major Digital Assets' },
]

function MarketCoverage() {
  return (
    <section className="market-strip" id="markets">
      <div className="container market-grid">
        {markets.map((market) => (
          <article className="market-item" key={market.name}>
            <span className="market-icon">{market.icon}</span>
            <div>
              <h3>{market.name}</h3>
              <p>{market.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MarketCoverage
