import { useState } from 'react'
import styles from './CodeBlock.module.css'

// Minimal Python syntax highlighter
function highlight(code) {
  const keywords = ['class', 'def', 'return', 'self', 'from', 'import', 'if', 'else', 'for', 'in', 'raise', 'pass', 'and', 'or', 'not', 'True', 'False', 'None', 'super', 'isinstance', 'print', 'list', 'str', 'float']
  const decorators = /@\w+/g
  const strings = /(f?"[^"\\]*(?:\\.[^"\\]*)*"|f?'[^'\\]*(?:\\.[^'\\]*)*')/g
  const comments = /(#.*$)/gm
  const numbers = /\b(\d+\.?\d*)\b/g
  const builtins = /\b(ABC|abstractmethod|math|type|ValueError)\b/g

  let escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Order matters — apply in reverse specificity
  escaped = escaped.replace(comments, '<span class="cm">$1</span>')
  escaped = escaped.replace(strings, '<span class="st">$1</span>')
  escaped = escaped.replace(decorators, '<span class="dc">$&</span>')
  escaped = escaped.replace(builtins, '<span class="bi">$1</span>')
  escaped = escaped.replace(numbers, '<span class="nm">$1</span>')
  keywords.forEach(kw => {
    escaped = escaped.replace(
      new RegExp(`\\b(${kw})\\b`, 'g'),
      '<span class="kw">$1</span>'
    )
  })

  return escaped
}

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.wrap}>
      <button className={styles.copy} onClick={copy}>
        {copied ? '✓ copied' : 'copy'}
      </button>
      <pre className={styles.pre}>
        <code
          className={styles.code}
          dangerouslySetInnerHTML={{ __html: highlight(code) }}
        />
      </pre>
    </div>
  )
}
