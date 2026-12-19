import { useEffect, useState } from 'react'
import { subscribeToMenuByCategory } from '../services/vendors.js'

export function useMenuByCategory(vendorId, category) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const unsubscribe = subscribeToMenuByCategory(
      vendorId,
      category,
      (data) => { setItems(data); setLoading(false) },
      (err) => { setError(err.message); setLoading(false) },
    )
    return unsubscribe // category changed or page left: stop the old query
  }, [vendorId, category])

  return { items, loading, error }
}