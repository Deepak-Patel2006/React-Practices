import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import { MyshopcontextProvider } from './context/Mywebs.jsx'

createRoot(document.getElementById('root')).render(
    <MyshopcontextProvider>
        <App />
    </MyshopcontextProvider>

)
