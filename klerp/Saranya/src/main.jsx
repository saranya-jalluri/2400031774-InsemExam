import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Curd from './components/Curd.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Curd />
  </StrictMode>,
)
