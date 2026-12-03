import React from 'react'
// ReactDOM mounts the React tree into the root element declared in index.html.
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Load the Tailwind layers and the app's shared visual theme.
import './index.css'

// StrictMode helps surface development-time issues while rendering the app.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
