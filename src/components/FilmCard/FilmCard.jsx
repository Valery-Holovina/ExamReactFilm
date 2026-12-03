
import { Link } from 'react-router'
import { useWatchlist } from '../../context/WatchlistContext'

import styles from './FilmCard.module.css'

function FilmCard({ film }) {
  const { addFilm, removeFilm, isInWatchlist } = useWatchlist()

  const saved = isInWatchlist(film.id)

  function handleWatchlistClick(event) {
    event.preventDefault()
    event.stopPropagation()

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
          <p> {film.rt_score}%</p>

          <button
            className={styles.watchlistButton}
            onClick={handleWatchlistClick}
          >
            {saved ? '✓ У списку обраного' : '+ Додати до обраного'}
          </button>
        </div>
      </article>
    </Link>
  )
}

export default FilmCard
