import styles from './Header.module.css'

export default function Header({ title }) {
  return (
    <header className={styles.header}>
      <h2>🎬 {title}</h2>
    </header>
  )
}