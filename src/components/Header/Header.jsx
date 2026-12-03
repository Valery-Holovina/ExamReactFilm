
import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import styles from './Header.module.css'

function Header({ title }) {
  const { user, logout } = useAuth()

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

          {user ? (
            <>
             <Link to="/profile" className={styles.userName}>
  {user.firstName}
</Link>

              <button
                className={styles.authButton}
                onClick={logout}
              >
                Вийти
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.loginLink}>
              Увійти
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header


