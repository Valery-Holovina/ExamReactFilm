import styles from './Footer.module.css'

export default function Footer({ author }) {
  return (
    <footer className={styles.footer}>
       {new Date().getFullYear()} · {author} ·
      дані: Studio Ghibli API
    </footer>
  )
}