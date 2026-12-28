import { workflow } from '../../content/homepage.js'
import Icon from './Icon.jsx'

export default function WorkflowSteps({ details }) {
  return (
    <ol className={details ? 'workflow-grid method-steps' : 'workflow-grid workflow-overview'} role="list">
      {workflow.map(({ icon, title, text }, index) => (
        <li className="workflow-step" key={title}>
          <div className="workflow-symbol"><Icon name={icon} /></div>
          {index < workflow.length - 1 && <Icon name="arrow" className="workflow-arrow" />}
          <div>
            <h3>{title}</h3>
            <p>{details ? details[index] : text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
