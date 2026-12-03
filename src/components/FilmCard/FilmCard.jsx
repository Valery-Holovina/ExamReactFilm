
import { Link, useNavigate } from 'react-router'
import { useWatchlist } from '../../context/WatchlistContext'
import { useAuth } from '../../context/AuthContext'

import styles from './FilmCard.module.css'

function FilmCard({ film }) {
  const { addFilm, removeFilm, isInWatchlist } = useWatchlist()
  const { user } = useAuth()
  const navigate = useNavigate()

  const saved = isInWatchlist(film.id)

  function handleWatchlistClick(event) {
    event.preventDefault()
    event.stopPropagation()

    if (!user) {
      navigate('/login')
      return
    }

    if (saved) {
      removeFilm(film.id)
    } else {
      addFilm(film)
    }
  }

  return (
    <Link to={`/film/${film.id}`} className={styles.link}>
      <article className={styles.card}>
        <img
          src={film.image}
          alt={film.title}
          className={styles.poster}
        />

        <div className={styles.info}>
          <h2>{film.title}</h2>
          <p>{film.release_date} · {film.director}</p>
          <p>{film.rt_score}%</p>

          <button
            className={styles.watchlistButton}
            onClick={handleWatchlistClick}
          >
            {!user
              ? 'Увійдіть, щоб додати до обраного'
              : saved
                ? '✓ У списку обраного'
                : '+ Додати до обраного'}
          </button>
        </div>
      </article>
    </Link>
  )
}

export default FilmCard

