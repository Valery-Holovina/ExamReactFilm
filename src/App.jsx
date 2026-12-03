import { BrowserRouter, Routes, Route } from 'react-router'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import HomePage from './pages/HomePage'
import FilmPage from './pages/FilmPage'
import NotFoundPage from './pages/NotFoundPage'
import WatchlistPage from './pages/WatchlistPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header title="🎬 Кінотека" />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/film/:id" element={<FilmPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer author="Your Name" />
      </div>
    </BrowserRouter>
  )
}

export default App