import { useEffect, useState } from 'react'
import Loader from '../../components/loader'

export default function PhotosPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(t)
  }, [])

  return loading ? (
    <Loader />
  ) : (
    <div>
      <h2>Fotos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} style={{ background: '#eee', height: 100, borderRadius: 8 }} />
        ))}
      </div>
    </div>
  )
}
