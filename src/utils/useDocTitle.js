import { useEffect } from 'react'

const BASE = 'Webiyieldo.com'

/** Sets the browser tab title for the current page. */
export default function useDocTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - ${BASE}` : BASE
  }, [title])
}
