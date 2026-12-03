import { BrowserRouter, Routes, Route } from 'react-router'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'

import HomePage from './pages/HomePage'
import FilmPage from './pages/FilmPage'
import NotFoundPage from './pages/NotFoundPage'
import WatchlistPage from './pages/WatchlistPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'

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
            <Route
  path="/watchlist"
  element={
    <ProtectedRoute>
      <WatchlistPage />
    </ProtectedRoute>
  }
/>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer author="Films" />
      </div>
    </BrowserRouter>
  )
}

export default App