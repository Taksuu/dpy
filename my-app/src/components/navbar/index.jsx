export default function Navbar({ current, onNavigate }) {
  const items = [
    { key: 'home', label: 'Home' },
    { key: 'videos', label: 'Vídeos' },
    { key: 'users', label: 'Usuários' },
    { key: 'photos', label: 'Fotos' },
  ]
  return (
    <nav style={{ display: 'flex', gap: 12, padding: 16, borderBottom: '1px solid #e5e7eb' }}>
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onNavigate(it.key)}
          style={{
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid #e5e7eb',
            background: current === it.key ? '#3b82f6' : '#fff',
            color: current === it.key ? '#fff' : '#111',
            cursor: 'pointer',
          }}
        >
          {it.label}
        </button>
      ))}
    </nav>
  )
}
