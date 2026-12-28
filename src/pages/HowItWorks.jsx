import ContentPage from './ContentPage.jsx'
import ActionLink from '../components/ui/ActionLink.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WorkflowSteps from '../components/ui/WorkflowSteps.jsx'
import { links } from '../config/site.js'
import { workflowDetails } from '../content/pages.js'

export default function HowItWorks() {
  return (
    <ContentPage className="method-page" label={links.workflow.label} title="From raw data to clearer understanding."
      description="Follow how SIPAT turns source information into a research assessment you can examine and interpret for yourself."
      phoneAction={<ActionLink href="#workflow-steps" icon="arrow">Follow the workflow</ActionLink>}>
      <section className="detail-band section-pad" id="workflow-steps" aria-labelledby="process-title" tabIndex={-1}>
        <div className="container process-wrap">
          <SectionHeading id="process-title" title="The intelligence workflow" />
          <WorkflowSteps details={workflowDetails} />
        </div>
      </section>
      <section className="method-reading section-pad" aria-labelledby="explanation-title">
        <div className="container editorial-split">
          <div>
            <SectionHeading id="explanation-title" title="How a score becomes an explanation" />
            <div className="copy-block">
              <div>
                <Icon name="bars" />
                <div>
                  <h3>Rules calculate the assessment</h3>
                  <p>SIPAT’s rule engine produces numerical assessments based on defined inputs and methods.</p>
                </div>
              </div>
              <div>
                <Icon name="chip" />
                <div>
                  <h3>AI explains the evidence</h3>
                  <p>AI interprets the available factors. The source data and rule-based score stay intact, and missing evidence stays visible.</p>
                </div>
              </div>
            </div>
          </div>
          <aside className="method-example" aria-labelledby="example-title">
            <p className="section-label">Illustrative example</p>
            <h3 id="example-title">When <span>EUR/USD</span> factors disagree</h3>
            <dl className="example-factors">
              <div>
                <dt><Icon name="bars" />Fundamental factor</dt>
                <dd>Higher-than-expected European inflation could support the euro if it changes interest rate expectations.</dd>
              </div>
              <div>
                <dt><Icon name="trend" />Technical factor</dt>
                <dd>At the same time, a falling EUR/USD chart could point to technical weakness.</dd>
              </div>
              <div>
                <dt><Icon name="eye" />Conflicting evidence</dt>
                <dd>The scorecard can show both factors. The explanation puts the disagreement in context so you can judge its significance independently.</dd>
              </div>
            </dl>
          </aside>
          <div className="detail-actions">
            <ActionLink href={links.product.href} icon="arrow">Explore the product</ActionLink>
            <ActionLink href={links.markets.href} variant="secondary" icon="arrow">Explore markets</ActionLink>
          </div>
        </div>
      </section>
    </ContentPage>
  )
}
