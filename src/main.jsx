import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import FavoritesProvider from './context/FavoritesProvider'
import HiddenTasksProvider from './context/HiddenTasksProvider'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <HiddenTasksProvider>
          <App />
        </HiddenTasksProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
)
