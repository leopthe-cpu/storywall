import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { loadAnalytics } from '@/lib/analytics'
import { reloadOnStaleChunks } from '@/lib/staleChunkReload'

reloadOnStaleChunks()
loadAnalytics()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
