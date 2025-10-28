import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import '@radix-ui/themes/styles.css'

const domNode = document.getElementById('root') as HTMLDivElement
const root = createRoot(domNode)
root.render(<App />)
