import { useEffect, useRef, useState } from 'react'
import { legacySections, memberLinks, primaryLinks } from '../../config/site.js'
import ActionLink from '../ui/ActionLink.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Icon from '../ui/Icon.jsx'

const readHash = () => {
  const path = window.location.pathname
  if (path === '/' || path === '/index.html') {
    const hash = legacySections[window.location.hash] ?? window.location.hash
    return hash ? `/${hash}` : '/'
  }
  return `${path}${window.location.hash}`
}
const desktopQuery = '(min-width: 62rem)'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches)
  const [active, setActive] = useState(readHash)
  const [expanded, setExpanded] = useState(null)
  const toggle = useRef(null)
  const disclosure = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const updateHash = () => setActive(readHash())
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia(desktopQuery)
    function updateLayout({ matches }) {
      setDesktop(matches)
      setOpen(false)
      setExpanded(null)
    }
    breakpoint.addEventListener('change', updateLayout)
    return () => breakpoint.removeEventListener('change', updateLayout)
  }, [])

  useEffect(() => {
    if (!open && !expanded) return

    function dismissOnOutsideClick(event) {
      if (!header.current.contains(event.target)) {
        if (open && header.current.contains(document.activeElement)) {
          toggle.current.focus({ preventScroll: true })
        }
        setOpen(false)
        setExpanded(null)
        return
      }

      if (expanded && !event.target.closest('.nav-disclosure') &&
        !disclosure.current?.closest('li').contains(event.target)) setExpanded(null)
    }

    document.addEventListener('click', dismissOnOutsideClick)
    return () => document.removeEventListener('click', dismissOnOutsideClick)
  }, [open, expanded])

  function closeAfterNavigation(event) {
    if ((!open && !expanded) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const link = event.currentTarget
    if (link.getAttribute('href').startsWith('#')) {
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true })
    } else if (open) {
      toggle.current?.focus({ preventScroll: true })
    }
    setOpen(false)
    setExpanded(null)
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || (!open && !expanded)) return
    event.preventDefault()

    if (expanded) {
      disclosure.current?.focus({ preventScroll: true })
      setExpanded(null)
    } else {
      toggle.current?.focus({ preventScroll: true })
      setOpen(false)
    }
  }

  function handleBlur(event) {
    const next = event.relatedTarget
    if (!next) return

    if (open && !event.currentTarget.contains(next)) setOpen(false)
    if (expanded && !disclosure.current?.closest('li').contains(next)) setExpanded(null)
  }

  function toggleMenu() {
    setOpen(!open)
    setExpanded(null)
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <nav className="container navbar" aria-label="Main navigation">
        <BrandLogo onClick={closeAfterNavigation} />
        <button ref={toggle} type="button" className="menu-toggle"
          aria-expanded={open} aria-controls="primary-menu" onClick={toggleMenu}>
          <Icon name={open ? 'close' : 'menu'} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
        <div className="nav-menu" id="primary-menu" data-open={open} inert={!desktop && !open}>
          <ul className="nav-links" role="list">
            {primaryLinks.map(({ label, href, submenu }) => {
              const submenuId = submenu && `nav-${href.replace(/\W/g, '')}`
              const isExpanded = expanded === submenuId

              return (
                <li className="nav-item" key={href}>
                  <div className="nav-link-row">
                    <a href={href} aria-current={active === href ? 'page' : undefined}
                      data-current={submenu?.some((item) => item.href === active) || undefined}
                      onClick={closeAfterNavigation}>{label}</a>
                    {submenu && (
                      <button ref={isExpanded ? disclosure : null} type="button" className="nav-disclosure"
                        aria-label={`${label} links`} aria-expanded={isExpanded} aria-controls={submenuId}
                        onClick={() => setExpanded(isExpanded ? null : submenuId)}>
                        <Icon name="chevron" />
                      </button>
                    )}
                  </div>
                  {submenu && (
                    <ul id={submenuId} className="nav-submenu" role="list" data-open={isExpanded} inert={!isExpanded}>
                      {submenu.map((item) => (
                        <li key={item.href}>
                          <a href={item.href} aria-current={active === item.href ? 'location' : undefined}
                            onClick={closeAfterNavigation}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="nav-actions">
            {memberLinks.map(({ label, href, variant }) => (
              <ActionLink key={label} href={href} variant={variant}
                onClick={closeAfterNavigation} describedBy="nav-account-status">{label}</ActionLink>
            ))}
            {memberLinks.some(({ href }) => !href) && (
              <small id="nav-account-status" className="nav-account-status">Member access pending</small>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
