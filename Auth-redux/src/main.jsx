import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './Routes/approutes'
import {Provider} from 'react-redux'
import { store } from './App/Store'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
   <Provider store={store}>
     <AppRoutes/>
    <ToastContainer />
   </Provider>
)
