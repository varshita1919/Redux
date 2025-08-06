import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' //wrap components so all  wrapped components can use the state
import './index.css'
import App from './App.jsx'
import { store } from './middleware/store.js'

createRoot(document.getElementById('root')).render(
 <Provider store={store}>
  <App/> 
 </Provider>
)
