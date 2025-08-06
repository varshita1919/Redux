import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import ProductList from './components/productList'
import Cart from './components/Cart'
import UserList from './api/UserList'
import SecondUserList from './api/SeconduserList'
import UserListAxios from './api/UserListAxios'
import Fetch from './middleware/Fetch'
import FirstError from './error/FirstError'

function App() {
  

  return (
    
      <div>
        <h1>Fetching API in React :Fetch</h1>
        <FirstError name="Viuu"/>
          
      </div>
      
    
  )
}

export default App;
