import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router-dom';
import { WishlistProvider } from './storage/Context.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
 <WishlistProvider>
 <BrowserRouter>
    <App />
    </BrowserRouter>
 </WishlistProvider>
 
  
  </StrictMode>,
)
