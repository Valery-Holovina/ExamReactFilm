import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h1>404 — Сторінку не знайдено</h1>
      <p>На жаль, такої сторінки не існує.</p>
      <Link to="/">Повернутися на головну</Link>
    </section>
  )
}

export default NotFoundPage