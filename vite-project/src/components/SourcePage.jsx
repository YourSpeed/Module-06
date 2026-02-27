import { useEffect, useState } from 'react'
import styles from './SourcePage.module.css'

export default function SourcePage({ type }) {
  const [content, setContent] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (type === 'html') {
      setContent(document.documentElement.outerHTML)
    } else if (type === 'css') {
      // Collect all inline style tags
      const sheets = Array.from(document.styleSheets)
      let css = ''
      sheets.forEach(sheet => {
        try {
          const rules = Array.from(sheet.cssRules || [])
          rules.forEach(rule => { css += rule.cssText + '\n\n' })
        } catch {
          // cross-origin sheets — skip
        }
      })
      setContent(css || '/* No inline CSS found — styles are loaded via CSS modules */')
    }
  }, [type])

  const copy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = content.split('\n')

  const isHtml = type === 'html'
  const color = isHtml ? 'var(--accent-amber)' : 'var(--accent-violet)'
  const badge = isHtml ? 'HTML' : 'CSS'
  const filename = isHtml ? 'index.html (runtime DOM)' : 'computed styles (all rules)'

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.badge} style={{ '--badge-color': color }}>{badge}</span>
        <h2 className={styles.title} style={{ color }}>
          {isHtml ? '</ Source>' : '{ Styles }'}
        </h2>
        <p className={styles.subtitle}>{filename}</p>
      </header>

      <div className={styles.fileBox}>
        <div className={styles.fileHeader}>
          <div className={styles.dots}>
            <span /><span /><span />
          </div>
          <span className={styles.fileName}>{isHtml ? 'index.html' : 'styles.css'}</span>
          <button className={styles.copyBtn} onClick={copy}>
            {copied ? '✓ copied' : 'copy all'}
          </button>
        </div>
        <div className={styles.codeArea}>
          <pre className={styles.pre}>
            {lines.map((line, i) => (
              <div key={i} className={styles.line}>
                <span className={styles.ln}>{i + 1}</span>
                <span className={styles.code}>{line}</span>
              </div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  )
}
