
import { useState, useEffect } from 'react'
import { FILMS_URL } from '../api/endpoints'
import FilmCard from '../components/FilmCard/FilmCard'

function HomePage() {
  const [films, setFilms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [director, setDirector] = useState('all')
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    async function fetchFilms() {
      try {
        const response = await fetch(FILMS_URL)

        if (!response.ok) {
          throw new Error('Не вдалося отримати фільми')
        }

        const data = await response.json()
        setFilms(data)

      } catch (err) {
        setError(err.message)

      } finally {
        setIsLoading(false)
      }
    }

    fetchFilms()
  }, [])

  const filteredFilms = films
    .filter((film) =>
      film.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((film) => {
      if (director === 'all') return true

      if (director === 'miyazaki') {
        return film.director === 'Hayao Miyazaki'
      }

      if (director === 'takahata') {
        return film.director === 'Isao Takahata'
      }

      if (director === 'other') {
        return !['Hayao Miyazaki', 'Isao Takahata'].includes(film.director)
      }

      return true
    })

  const sortedFilms = [...filteredFilms].sort((a, b) => {
    if (sort === 'newest') {
      return Number(b.release_date) - Number(a.release_date)
    }

    if (sort === 'oldest') {
      return Number(a.release_date) - Number(b.release_date)
    }

    if (sort === 'rating') {
      return Number(b.rt_score) - Number(a.rt_score)
    }

    return 0
  })

  if (isLoading) {
    return <p>Завантаження фільмів...</p>
  }

  if (error) {
    return <p>!!! Не вдалося завантажити фільми: {error}</p>
  }

  return (
    <section>
      <h1>Фільми студії Ghibli</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Пошук фільмів..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={director}
          onChange={(e) => setDirector(e.target.value)}
        >
          <option value="all">Усі режисери</option>
          <option value="miyazaki">Хаяо Міядзакі</option>
          <option value="takahata">Ісао Такахата</option>
          <option value="other">Інші режисери</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Від найновіших</option>
          <option value="oldest">Від найстаріших</option>
          <option value="rating">За рейтингом</option>
        </select>
      </div>

      <p>Знайдено: {sortedFilms.length} фільмів</p>

      <div className="films-grid">
        {sortedFilms.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </section>
  )
}

export default HomePage
