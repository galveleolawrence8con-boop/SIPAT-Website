import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { links } from '../config/site.js'
import { workflow } from '../content/homepage.js'

export default function IntelligenceWorkflow() {
  return (
    <section className="section-pad workflow" id="how-it-works" aria-labelledby="workflow-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="workflow-title" label="Explainable Intelligence" title="From Data to Understanding">
          SIPAT turns complex market information into clear, explainable insights.
        </SectionHeading>
        <ol className="workflow-grid" role="list">
          {workflow.map(({ icon, title, text }, index) => (
            <li className="workflow-step" key={title}>
              <Icon name={icon} className="workflow-icon" />
              <div><h3>{title}</h3><p>{text}</p></div>
              {index < workflow.length - 1 && <Icon name="arrow" className="workflow-arrow" />}
            </li>
          ))}
        </ol>
        <div className="workflow-next">
          <a className="section-link preview-link" href={links.workflow.href}>
            Explore the methodology <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
