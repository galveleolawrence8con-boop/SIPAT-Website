import { useEffect, useRef, useState } from 'react'
import { legacySections, memberLinks, primaryLinks, publicPagePath } from '../../config/site.js'
import ActionLink from '../ui/ActionLink.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import Icon from '../ui/Icon.jsx'
import { fragmentTarget } from './useFragmentFocus.js'

const readLocation = () => {
  const { pathname, hash } = window.location
  const path = publicPagePath(pathname)
  return path + (path === '/' ? legacySections[hash] ?? hash : hash)
}
const desktopQuery = '(min-width: 62rem)'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches)
  const [active, setActive] = useState(readLocation)
  const currentPage = active.split('#')[0]
  const [expanded, setExpanded] = useState(null)
  const toggle = useRef(null)
  const disclosure = useRef(null)
  const header = useRef(null)
  const focusedControl = useRef(null)

  useEffect(() => {
    const updateHash = () => setActive(readLocation())
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia(desktopQuery)
    function updateLayout({ matches }) {
      const focused = focusedControl.current
      if (matches && focused === toggle.current) {
        header.current.querySelector('.nav-link-row > a')?.focus({ preventScroll: true })
      } else if (!matches && focused?.closest('.nav-menu')) {
        toggle.current?.focus({ preventScroll: true })
      }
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

    const destination = new URL(event.currentTarget.href)
    if (destination.origin === window.location.origin &&
      publicPagePath(destination.pathname) === currentPage && destination.hash) {
      fragmentTarget(destination)?.focus({ preventScroll: true })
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
    if (!event.currentTarget.contains(next)) focusedControl.current = null

    if (open && !event.currentTarget.contains(next)) setOpen(false)
    if (expanded && !disclosure.current?.closest('li').contains(next)) setExpanded(null)
  }

  function toggleMenu() {
    setOpen(!open)
    setExpanded(null)
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleKeyDown} onBlur={handleBlur}
      onFocus={(event) => { focusedControl.current = event.target }}>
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
                    <a href={href} aria-current={currentPage === href ? 'page' : undefined}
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
