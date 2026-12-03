import styles from './FilmCard.module.css'

function FilmCard({ film }) {
  return (
    <article className={styles.card}>
      <img
        src={film.image}
        alt={film.title}
        className={styles.poster}
      />

      <div className={styles.info}>
        <h2>{film.title}</h2>

        <p>
          {film.release_date} · {film.director}
        </p>

        <p> {film.rt_score}%</p>
      </div>
    </article>
  )
}

export default FilmCard