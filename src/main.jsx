import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Nav from "./component/nav/nav.jsx"
import Hero from './component/hero/Hero.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav></Nav>
    <Hero></Hero>
    <App />
  </StrictMode>,
)
