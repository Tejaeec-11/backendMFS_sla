import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import CounterProvider from './provider/CounterProvider'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CounterProvider>
      <BrowserRouter>
      <App />
      </BrowserRouter>
    </CounterProvider>
  </React.StrictMode>
)


// File	Responsibility
// CounterContext.jsx	Creates Context
// CounterProvider.jsx	Manages and shares state
// App.jsx	Consumes Context
// NavBar.jsx	Also consumes Context
// main.jsx	Wraps App with Provider