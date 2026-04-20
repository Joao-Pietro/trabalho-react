import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Games from './pages/Games'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app-container">
      <Header />
      
      <nav className="navbar">
        <ul className="nav-list">
          <li>
            <button 
              className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              🏠 Home
            </button>
          </li>
          <li>
            <button 
              className={`nav-button ${currentPage === 'games' ? 'active' : ''}`}
              onClick={() => setCurrentPage('games')}
            >
              🎮 Jogos
            </button>
          </li>
        </ul>
      </nav>

      <main className="main-content">
        {currentPage === 'home' && <Home />}
        {currentPage === 'games' && <Games />}
      </main>

      <Footer />
    </div>
  )
}

export default App
