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
    }

    focusTarget()
    window.addEventListener('hashchange', focusTarget)
    return () => window.removeEventListener('hashchange', focusTarget)
  }, [])
}
