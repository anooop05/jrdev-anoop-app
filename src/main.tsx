import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './components/CartContext';
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
