import '@vitejs/plugin-react-swc/preamble'
import { createRoot } from 'react-dom/client'
import { getConfigFromString } from '@nmp-js/huck/client'
import App from './App'

const el = document.getElementById('app')!
const configString = el.dataset.config
const config = configString ? getConfigFromString(configString) : undefined

createRoot(el).render(<App config={config} />)
