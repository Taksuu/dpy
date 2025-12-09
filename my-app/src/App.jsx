import './App.css'
import { useEffect, useState } from 'react'
import Navbar from './components/navbar'
import SearchVideoList from './components/search-video-list/index.jsx'
import HomePage from './pages/home'
import UsersPage from './pages/users'
import PhotosPage from './pages/photos'

function App() {
  const [page, setPage] = useState('home')

  useEffect(() => {
    const onHashChange = () => {
      const key = window.location.hash.replace('#', '')
      if (key) setPage(key)
    }
    window.addEventListener('hashchange', onHashChange)
    onHashChange()
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (key) => {
    window.location.hash = key
    setPage(key)
  }

  const renderPage = () => {
    if (page === 'home') return <HomePage />
    if (page === 'videos') return <SearchVideoList />
    if (page === 'users') return <UsersPage />
    if (page === 'photos') return <PhotosPage />
    return <HomePage />
  }

  return (
    <>
      <Navbar current={page} onNavigate={navigate} />
      {renderPage()}
    </>
  )
}

export default App
