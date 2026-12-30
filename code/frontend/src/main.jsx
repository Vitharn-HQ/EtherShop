import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="labs-demo-notice" role="status">LAB DEMO — Sample storefront; no real checkout or payment processing.</div><div className="labs-demo-app"><App /></div>
  </React.StrictMode>,
)
