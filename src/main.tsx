import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './style.css'
import './ui/ui.css'
import './ui/feedback.css'
import './affiliate/affiliate.css'
import './pages/home.css'
import './pages/content.css'
import './mockup.css'
/* Crisp mockup scale, flat glass tiles, no gradient washes. */
import './polish.css'
/* Last, so touch targets and mobile type floors still win. */
import './responsive.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

