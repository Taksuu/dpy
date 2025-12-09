import { useEffect, useState } from 'react'
import Loader from '../loader'

export default function SearchVideoList() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  return loading ? (
    <Loader />
  ) : (
    <div>
      <h2>Lista de vídeos</h2>
      <ul>
        <li>Vídeo 1</li>
        <li>Vídeo 2</li>
        <li>Vídeo 3</li>
      </ul>
    </div>
  )
}
