import { useEffect, useState } from 'react'
import { fetchJson } from '../services/api'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) {
      setLoading(false)
      return
    }

    let isMounted = true
    setLoading(true)
    setError(null)

    fetchJson(url)
      .then((result) => {
        if (isMounted) {
          setData(result)
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err)
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [url])

  return { data, loading, error }
}
