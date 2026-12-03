
import { Link } from 'react-router'
import styles from './Header.module.css'

function Header({ title }) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          {title}
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Головна
          </Link>

          <Link to="/watchlist" className={styles.navLink}>
            Обране
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header

