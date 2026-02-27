import styles from './TabBar.module.css'

const TABS = [
  { id: 'oop',  label: 'OOP' },
  { id: 'html', label: 'HTML' },
  { id: 'css',  label: 'CSS'  },
]

export default function TabBar({ active, onChange }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.bar}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${active === tab.id ? styles.active : ''}`}
            onClick={() => onChange(tab.id)}
          >
            <span className={styles.label}>{tab.label}</span>
            {active === tab.id && <span className={styles.indicator} />}
          </button>
        ))}
      </div>
    </nav>
  )
}
