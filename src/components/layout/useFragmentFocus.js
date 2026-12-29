import { useEffect } from 'react'
import { legacySections, publicPagePath } from '../../config/site.js'

export function fragmentTarget({ pathname, hash }) {
  const section = publicPagePath(pathname) === '/' ? legacySections[hash] ?? hash : hash
  return section ? document.getElementById(section.slice(1)) : null
}

export default function useFragmentFocus() {
  useEffect(() => {
    function focusTarget() {
      const target = fragmentTarget(window.location)
      target?.scrollIntoView({ behavior: 'instant' })
      target?.focus({ preventScroll: true })
      return target
    }

    let disposed = false
    const initialTarget = focusTarget()
    const initialScroll = window.scrollY

    if (initialTarget && document.fonts.status === 'loading') {
      document.fonts.ready.then(() => {
        if (disposed || document.activeElement !== initialTarget || window.scrollY !== initialScroll) return

        const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0
        if (initialTarget.getBoundingClientRect().top < headerBottom) {
          initialTarget.scrollIntoView({ behavior: 'instant' })
        }
      })
    }

    window.addEventListener('hashchange', focusTarget)
    return () => {
      disposed = true
      window.removeEventListener('hashchange', focusTarget)
    }
  }, [])
}
