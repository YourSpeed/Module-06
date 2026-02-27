import { useState } from 'react'
import CodeBlock from './CodeBlock.jsx'
import styles from './PrincipleCard.module.css'

export default function PrincipleCard({ principle, index }) {
  const [open, setOpen] = useState(false)
  const { label, color, tagline, description, points, code } = principle

  return (
    <div
      className={`${styles.card} ${open ? styles.open : ''}`}
      style={{ '--card-color': color, animationDelay: `${index * 80}ms` }}
    >
      <button
        className={styles.header}
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <div className={styles.headerLeft}>
          <span className={styles.index}>0{index + 1}</span>
          <div>
            <h2 className={styles.title}>{label}</h2>
            <p className={styles.tagline}>{tagline}</p>
          </div>
        </div>
        <span className={styles.chevron} aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>

      {open && (
        <div className={styles.body}>
          <p className={styles.desc}>{description}</p>

          <ul className={styles.points}>
            {points.map((pt, i) => (
              <li key={i} className={styles.point}>
                <span className={styles.dot} />
                {pt}
              </li>
            ))}
          </ul>

          <div className={styles.codeWrap}>
            <div className={styles.codeHeader}>
              <span className={styles.codeLang}>python</span>
              <span className={styles.codeTitle}>{label.toLowerCase()}_example.py</span>
            </div>
            <CodeBlock code={code} />
          </div>
        </div>
      )}
    </div>
  )
}
