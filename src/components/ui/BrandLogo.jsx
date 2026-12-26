import { links, site } from '../../config/site.js'
import logo from '../../assets/branding/sipat-logo.webp'

export default function BrandLogo({ onClick }) {
  return (
    <a className="brand" href={links.home.href} aria-label={`${site.name} home`} onClick={onClick}>
      <img src={logo} width="848" height="202" alt="" />
    </a>
  )
}
