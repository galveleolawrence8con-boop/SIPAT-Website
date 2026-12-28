import Icon from '../components/ui/Icon.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { customerSegments } from '../content/homepage.js'

export default function CustomerSegments() {
  return (
    <section className="section-pad customers" id="customers" aria-labelledby="customers-title" tabIndex={-1}>
      <span id="audience" className="legacy-anchor" aria-hidden="true" />
      <div className="container customer-layout">
        <SectionHeading id="customers-title" label="Designed for Every Level" title="A Trading Intelligence Partner for Every Trader">
          Whether you’re learning the basics or refining a professional process, SIPAT helps make market factors easier to compare and understand.
        </SectionHeading>
        <ul className="customer-grid" role="list">
          {customerSegments.map(({ icon, title, text }) => (
            <li className="customer-card" key={title}>
              <Icon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
