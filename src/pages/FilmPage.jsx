
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { getFilmUrl } from '../api/endpoints'

function FilmPage() {
  const { id } = useParams()

  const [film, setFilm] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchFilm() {
      try {
        const response = await fetch(getFilmUrl(id))

        if (!response.ok) {
          throw new Error('Не вдалося знайти фільм')
        }

        const data = await response.json()
        setFilm(data)

      } catch (err) {
        setError(err.message)

      } finally {
        setIsLoading(false)
      }
    }

    fetchFilm()
  }, [id])

  if (isLoading) {
    return <p>Завантаження фільму...</p>
  }

  if (error) {
    return <p>Помилка: {error}</p>
  }

  if (!film) {
    return <p>Фільм не знайдено.</p>
  }

  
return (
  <section className="film-details">
    <Link to="/" className="back-link">
      ← Назад до всіх фільмів
    </Link>

    <div className="film-content">
      <div className="poster-wrapper">
        <img
          src={film.image}
          alt={film.title}
          className="film-details-poster"
        />
      </div>

      <div className="film-information">
        <span className="film-category">STUDIO GHIBLI COLLECTION</span>

        <h1>{film.title}</h1>

        <p className="original-title">{film.original_title}</p>

        <div className="film-rating">
          <span>★</span> {film.rt_score}% 
          <small>Rotten Tomatoes</small>
        </div>

        <div className="film-meta">
          <div>
            <span>РЕЖИСЕР</span>
            <strong>{film.director}</strong>
          </div>

          <div>
            <span>ПРОДЮСЕР</span>
            <strong>{film.producer}</strong>
          </div>

          <div>
            <span>РІК ВИПУСКУ</span>
            <strong>{film.release_date}</strong>
          </div>

          <div>
            <span>ТРИВАЛІСТЬ</span>
            <strong>{film.running_time} хв</strong>
          </div>
        </div>
      </div>
    </div>

    <div className="film-description">
      <h2>Про фільм</h2>
      <p>{film.description}</p>
    </div>
  </section>
)
}

export default FilmPage;
