import Icon from './Icon.jsx'

export default function ActionLink({ href, children, variant = 'primary', icon, onClick, describedBy }) {
  const className = `action action--${variant}`
  const content = <>{children}{href && icon && <Icon name={icon} />}</>

  if (!href) {
    return <span className={className} role="link" aria-disabled="true" aria-describedby={describedBy}>{content}</span>
  }

  return <a href={href} className={className} onClick={onClick}>{content}</a>
}
