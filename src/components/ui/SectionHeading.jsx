export default function SectionHeading({ id, label, title, children }) {
  return (
    <div className="section-heading">
      {label && <p className="section-label">{label}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  )
}
