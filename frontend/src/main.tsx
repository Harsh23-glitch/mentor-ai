import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Studio from './Studio.tsx'

const root = createRoot(document.getElementById('root')!)
if (import.meta.env.DEV && location.search === '?account') {
  import('./App').then(({default: App}) => root.render(<StrictMode><App /></StrictMode>))
} else {
  root.render(<StrictMode><Studio /></StrictMode>)
}
