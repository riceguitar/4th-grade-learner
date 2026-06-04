import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App'
import { syncBootstrap } from '@/sync/sync'
import '@/index.css'

// If a player is already known, pull their saved village from the server before
// the first render (offline-safe — falls straight through to local data if not).
async function boot() {
  await syncBootstrap()
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

void boot()
