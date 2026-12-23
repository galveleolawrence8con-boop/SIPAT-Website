import Icon from '../components/ui/Icon.jsx'
import logo from '../assets/branding/sipat-logo.png'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { examplePairs, productCapabilities, researchViews } from '../content/homepage.js'

function DevicePreview() {
  return (
    <figure className="device-preview">
      <div className="device-stage" aria-hidden="true">
        <div className="laptop">
          <div className="laptop-screen">
            <div className="preview-topbar">
              <img src={logo} width="848" height="202" alt="" />
              <span>Illustrative view</span>
            </div>
            <div className="preview-content">
              <div className="preview-summary">
                <p>Forex research</p>
                <p className="preview-pair">EUR/USD <span>Euro / US Dollar</span></p>
              </div>
              <div className="preview-factors">
                {researchViews.map(({ icon, label }) => (
                  <span key={label}><Icon name={icon} />{label}</span>
                ))}
              </div>
              <div className="preview-note">
                <Icon name="chip" />
                <span>AI-assisted interpretation</span>
              </div>
            </div>
          </div>
          <div className="laptop-base" />
        </div>
        <div className="phone">
          <div className="phone-screen">
            <img className="phone-brand" src={logo} width="848" height="202" alt="" />
            <span className="phone-title">Market scanner</span>
            <span className="phone-category">Forex</span>
            {examplePairs.map((pair) => <span className="phone-row" key={pair}>{pair}</span>)}
          </div>
        </div>
      </div>
      <figcaption>Illustrative product preview. Approved screenshots are pending.</figcaption>
    </figure>
  )
}

export default function ProductShowcase() {
  const title = <><span>A Complete</span>{' '}<span>Market View</span>{' '}<span>in One Platform.</span></>

  return (
    <section className="section-pad product" id="product" aria-labelledby="product-title" tabIndex={-1}>
      <div className="container product-layout">
        <div>
          <SectionHeading id="product-title" label="The SIPAT Intelligence" title={title}>
            Bring together fundamental, technical, institutional, sentiment and economic data with AI-assisted interpretation.
          </SectionHeading>
          <ul className="check-list" role="list">
            {productCapabilities.map((capability) => (
              <li key={capability}><Icon name="check" />{capability}</li>
            ))}
          </ul>
        </div>
        <DevicePreview />
      </div>
    </section>
  )
}
