import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

const App = () => {
  const [darkMode, setDarkMode] =useState(false)
  const [cartItems, setCartItems] = useState([])
  const addToCart = (product) => {
    setCartItems(prevItems => [...prevItems, product])
  }
  const [selectedCategory, setSelectedCategory] =useState('all')

  return (
    <div>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      <DarkModeToggle
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      />
      <label>Filter by Category: </label>
      <select 
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList 
      onAddToCart={addToCart}
      selectedCategory={selectedCategory}
      />

      <Cart cartItems={cartItems} />
    </div>
  )
}

export default App
