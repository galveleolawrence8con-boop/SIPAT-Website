import ContentPage from './ContentPage.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links } from '../config/site.js'
import { workflow } from '../content/homepage.js'
import { workflowDetails } from '../content/pages.js'

export default function HowItWorks() {
  return (
    <ContentPage className="method-page" label={links.workflow.label} title="From raw data to clearer understanding."
      description="Follow how SIPAT turns source information into a research assessment you can examine and interpret for yourself.">
      <section className="detail-band section-pad" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading id="process-title" title="The intelligence workflow" />
          <ol className="method-steps" role="list">
            {workflow.map(({ icon, title }, index) => (
              <li key={title}>
                <Icon name={icon} className="method-icon" />
                {index < workflow.length - 1 && <Icon name="arrow" className="method-arrow" />}
                <div><h3>{title}</h3><p>{workflowDetails[index]}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="method-reading section-pad" aria-labelledby="explanation-title">
        <div className="container editorial-split">
          <div>
            <SectionHeading id="explanation-title" title="How a score becomes an explanation" />
            <div className="copy-block">
              <h3>Rules calculate the assessment</h3>
              <p>SIPAT’s rule engine produces numerical assessments based on defined inputs and methods.</p>
              <h3>AI explains the evidence</h3>
              <p>AI interprets the available factors. The source data and rule-based score stay intact, and missing evidence stays visible.</p>
            </div>
          </div>
          <aside className="method-example" aria-labelledby="example-title">
            <p className="section-label">Illustrative example</p>
            <h3 id="example-title">When EUR/USD factors disagree</h3>
            <p>Higher-than-expected European inflation could support the euro if it changes interest rate expectations. At the same time, a falling EUR/USD chart could point to technical weakness.</p>
            <p>The scorecard can show both factors. The explanation puts the disagreement in context so you can judge its significance independently.</p>
          </aside>
        </div>
        <div className="container detail-actions">
          <a className="section-link" href={links.product.href}>Explore the product <Icon name="arrow" /></a>
          <a className="section-link" href={links.markets.href}>Explore markets <Icon name="arrow" /></a>
        </div>
      </section>
    </ContentPage>
  )
}
