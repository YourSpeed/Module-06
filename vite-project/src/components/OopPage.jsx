import PrincipleCard from './PrincipleCard.jsx'
import { principles } from '../data/principles.js'
import styles from './OopPage.module.css'

export default function OopPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Python · Object Oriented Programming</p>
        <h1 className={styles.title}>OOP Principles</h1>
        <p className={styles.subtitle}>
          The four pillars that make object-oriented code scalable, maintainable, and elegant.
        </p>
      </header>

      <div className={styles.cards}>
        {principles.map((p, i) => (
          <PrincipleCard key={p.id} principle={p} index={i} />
        ))}
      </div>
    </div>
  )
}
