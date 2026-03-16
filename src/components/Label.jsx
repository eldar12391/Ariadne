import { BASE } from '@/tokens.js'

export default function Label({ children }) {
  return <div style={{ ...BASE.label, lineHeight: 1.35 }}>{children}</div>
}
