import { useEffect, useState } from 'react'
import Loader from '../../components/loader'

export default function UsersPage() {
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])

  useEffect(() => {
    const t = setTimeout(() => {
      setUsers(['Ana', 'Bruno', 'Carlos', 'Diana'])
      setLoading(false)
    }, 1000)
    return () => clearTimeout(t)
  }, [])

  return loading ? (
    <Loader />
  ) : (
    <div>
      <h2>Usuários</h2>
      <ul>
        {users.map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
    </div>
  )
}
