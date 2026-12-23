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
              <span>Market Intelligence</span><span>Design preview</span>
            </div>
            <div className="preview-layout">
              <div className="preview-sidebar">
                <span>Overview</span><span>Market Scanner</span><span>Scorecards</span>
                <span>Economic Calendar</span><span>Research Notes</span>
              </div>
              <div className="preview-content">
                <p className="preview-pair">EUR/USD <span>Euro / US Dollar</span></p>
                <div className="preview-overview">
                  <div className="preview-score">
                    <span>SIPAT Total Score</span><strong>—</strong>
                    <small>Illustrative layout</small>
                  </div>
                  <div className="preview-context"><span>Market context</span></div>
                </div>
                <div className="preview-factors">
                  {researchViews.map((view) => <span key={view}>{view}<b>—</b></span>)}
                </div>
                <div className="preview-note">
                  <Icon name="chip" />
                  <div><strong>AI-assisted interpretation</strong><p>Review the factors behind an analytical score.</p></div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop-base" />
        </div>
        <div className="phone">
          <div className="phone-screen">
            <img className="phone-brand" src={logo} width="848" height="202" alt="" />
            <span className="phone-title">Market Scanner</span>
            <span className="phone-category">Forex</span>
            {examplePairs.map((pair) => <span className="phone-row" key={pair}>{pair}<b>—</b></span>)}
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
