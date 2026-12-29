import { useEffect, useLayoutEffect, useRef, useState } from 'react'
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

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(false)
  const [active, setActive] = useState(readLocation)
  const signIn = memberLinks.find(({ label }) => label === 'Sign In')
  const currentPage = active.split('#')[0]
  const hasPrimaryPage = primaryLinks.some(({ href }) => href === currentPage)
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

  useLayoutEffect(() => {
    // Read the CSS layout so enlarged root text and viewport changes use the same breakpoint.
    function updateLayout() {
      const matches = toggle.current.getClientRects().length === 0
      if (matches === desktop) return
      setDesktop(matches)
      setOpen(false)
      setExpanded(null)
    }
    updateLayout()
    const observer = new ResizeObserver(updateLayout)
    observer.observe(toggle.current)
    return () => observer.disconnect()
  }, [desktop])

  // Focus the new target after React has removed inert from the desktop links.
  useLayoutEffect(() => {
    const focused = focusedControl.current
    if (desktop && focused === toggle.current) {
      header.current.querySelector('.nav-link-row > a')?.focus({ preventScroll: true })
    } else if (desktop && focused?.closest('.nav-submenu')) {
      focused.closest('.nav-item')?.querySelector('.nav-disclosure')?.focus({ preventScroll: true })
    } else if (!desktop && focused?.closest('.nav-menu')) {
      toggle.current.focus({ preventScroll: true })
    }
  }, [desktop])

  useEffect(() => {
    if (!open && !expanded) return

    function dismissOnOutsideClick(event) {
      const clickedBackdrop = open && event.target === header.current
      if (clickedBackdrop || !header.current.contains(event.target)) {
        if (open && (clickedBackdrop || header.current.contains(document.activeElement))) {
          toggle.current.focus({ preventScroll: true })
        }
        setOpen(false)
        setExpanded(null)
        return
      }

      if (expanded && !event.target.closest('.nav-disclosure') &&
        !disclosure.current?.closest('li').contains(event.target)) setExpanded(null)
    }

    function dismissOnEscape(event) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      event.preventDefault()

      if (expanded) {
        if (open || header.current.contains(document.activeElement)) {
          disclosure.current?.focus({ preventScroll: true })
        }
        setExpanded(null)
      } else {
        toggle.current?.focus({ preventScroll: true })
        setOpen(false)
      }
    }

    document.addEventListener('click', dismissOnOutsideClick)
    document.addEventListener('keydown', dismissOnEscape)
    return () => {
      document.removeEventListener('click', dismissOnOutsideClick)
      document.removeEventListener('keydown', dismissOnEscape)
    }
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

  function handleBlur(event) {
    const next = event.relatedTarget
    if (!next) return
    if (!event.currentTarget.contains(next)) {
      focusedControl.current = null
      setOpen(false)
      setExpanded(null)
    } else if (desktop && expanded && !disclosure.current?.closest('li').contains(next)) {
      // Mobile submenus take up space. Let the click finish before moving its target.
      setExpanded(null)
    }
  }

  function toggleMenu() {
    if (open) toggle.current?.focus({ preventScroll: true })
    setOpen(!open)
    setExpanded(null)
  }

  return (
    <header className="site-header" ref={header} onBlur={handleBlur}
      onFocus={(event) => { focusedControl.current = event.target }}>
      <nav className="container navbar" aria-label="Main navigation">
        <BrandLogo onClick={closeAfterNavigation} />
        {signIn && (
          <div className="nav-mobile-signin">
            <ActionLink href={signIn.href} variant={signIn.variant}
              describedBy={!signIn.href ? 'nav-mobile-account-status' : undefined}>
              {signIn.label}
            </ActionLink>
            {!signIn.href && (
              <small id="nav-mobile-account-status" className="sr-only">Member access pending</small>
            )}
          </div>
        )}
        <button ref={toggle} type="button" className="menu-toggle"
          aria-expanded={open} aria-controls="primary-menu" onClick={toggleMenu}>
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">{open ? 'Close' : 'Menu'}</span>
        </button>
        <div className="nav-menu" id="primary-menu" data-open={open} inert={!desktop && !open}>
          <ul className="nav-links" role="list">
            {primaryLinks.map(({ label, href, submenu }) => {
              const submenuId = submenu && `nav-${href.replace(/\W/g, '')}`
              const isExpanded = expanded === submenuId

              return (
                <li className="nav-item" key={href}
                  onMouseEnter={() => { if (desktop && submenu) setExpanded(submenuId) }}
                  onMouseLeave={(event) => {
                    if (desktop && expanded === submenuId &&
                      !event.currentTarget.contains(document.activeElement)) setExpanded(null)
                  }}>
                  <div className="nav-link-row">
                    <a href={href} aria-current={currentPage === href ? 'page' : undefined}
                      data-current={(!hasPrimaryPage && submenu?.some((item) => item.href === active)) || undefined}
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
                onClick={closeAfterNavigation} describedBy={!href ? 'nav-account-status' : undefined}>{label}</ActionLink>
            ))}
            {memberLinks.some(({ href }) => !href) && (
              <small id="nav-account-status" className="sr-only nav-account-status">Member access pending</small>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
