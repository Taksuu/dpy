import { useEffect, useState } from 'react'
import Loader from '../../components/loader'

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  return loading ? (
    <Loader />
  ) : (
    <div>
      <h2>Home</h2>
      <p>Bem-vindo!</p>
    </div>
  )
}
