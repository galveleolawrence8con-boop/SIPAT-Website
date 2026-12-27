import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WorkflowSteps from '../components/ui/WorkflowSteps.jsx'
import { links } from '../config/site.js'

export default function IntelligenceWorkflow() {
  return (
    <section className="section-pad workflow" id="how-it-works" aria-labelledby="workflow-title" tabIndex={-1}>
      <div className="container process-wrap">
        <SectionHeading id="workflow-title" label="Explainable Intelligence" title="From Data to Understanding">
          SIPAT turns complex market information into clear, explainable insights.
        </SectionHeading>
        <WorkflowSteps />
        <div className="workflow-next">
          <a className="section-link preview-link" href={links.workflow.href}>
            Explore the methodology <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
