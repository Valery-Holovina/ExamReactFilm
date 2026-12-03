
import { createContext, useContext, useEffect, useState } from 'react'

const WatchlistContext = createContext()

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    const savedFilms = localStorage.getItem('ghibli-watchlist')
    return savedFilms ? JSON.parse(savedFilms) : []
  })

  useEffect(() => {
    localStorage.setItem('ghibli-watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  function addFilm(film) {
    setWatchlist((previous) => {
      if (previous.some((item) => item.id === film.id)) {
        return previous
      }

      return [...previous, film]
    })
  }

  function removeFilm(id) {
    setWatchlist((previous) =>
      previous.filter((film) => film.id !== id)
    )
  }

  function isInWatchlist(id) {
    return watchlist.some((film) => film.id === id)
  }

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addFilm, removeFilm, isInWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  return useContext(WatchlistContext)
}
