import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
// import Garage from './pages_garage/Garage';
// import Header from './header/header';
// import Footer from './footer/footer';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
    {/* <Header/>
    <Garage />
    <Footer/> */}
  </StrictMode>,
)
