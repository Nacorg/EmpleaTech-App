import { useEffect, useState } from 'react'
import { fetchJson } from '../services/api'

const defaultStats = {
  publicRepos: 0,
  followers: 0,
  following: 0,
  lastUpdate: null,
}

export function useGithubStats(users) {
  const [stats, setStats] = useState(defaultStats)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!users || users.length === 0) {
      setLoading(false)
      return
    }

    let isMounted = true
    setLoading(true)
    setError(null)

    Promise.all(users.map((user) => fetchJson(`https://api.github.com/users/${user}`)))
      .then((results) => {
        if (!isMounted) return

        const combined = results.reduce(
          (acc, current) => {
            acc.publicRepos += current.public_repos ?? 0
            acc.followers += current.followers ?? 0
            acc.following += current.following ?? 0
            const updatedAt = current.updated_at ? new Date(current.updated_at) : null
            if (updatedAt && (!acc.lastUpdate || updatedAt > acc.lastUpdate)) {
              acc.lastUpdate = updatedAt
            }
            return acc
          },
          { ...defaultStats },
        )

        setStats(combined)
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
  }, [users])

  return { stats, loading, error }
}
