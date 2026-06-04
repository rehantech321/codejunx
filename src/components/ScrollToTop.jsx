import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToHash } from '../utils/scrollToHash'

export default function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => scrollToHash(location.hash))
      return
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.hash])

  return null
}
