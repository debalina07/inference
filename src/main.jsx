import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/index.css'
import './styles/parts.css'

// HashRouter (URLs like /#/classes) is the most reliable router for GitHub
// Pages — no server rewrites needed and refreshes never 404.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
