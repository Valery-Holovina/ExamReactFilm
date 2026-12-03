
import { Link } from 'react-router'
import { useWatchlist } from '../context/WatchlistContext'
import FilmCard from '../components/FilmCard/FilmCard'

import styles from './WatchlistPage.module.css'

function WatchlistPage() {
  const { watchlist } = useWatchlist()

  return (
    <section className={styles.page}>
      <h1>Мій список обраного</h1>

      <p className={styles.count}>
        Збережено фільмів: {watchlist.length}
      </p>

      {watchlist.length === 0 ? (
        <div className={styles.empty}>

          <h2>Поки що тут порожньо</h2>

          <p>
            Ви ще не додали жодного фільму до обраного.
            Перегляньте колекцію та збережіть те, що хочете подивитися.
          </p>

          <Link to="/" className={styles.button}>
            Переглянути фільми
          </Link>
        </div>
      ) : (
        <div className="films-grid">
          {watchlist.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  )
}

export default WatchlistPage
