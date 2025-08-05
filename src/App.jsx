import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import ProductList from './components/productList'
import Cart from './components/Cart'

function App() {
  

  return (
    
      <div>
        <h1>Redux :State Management</h1>
        <ProductList/>
        <Cart/>
          
      </div>
      
    
  )
}

export default App;
