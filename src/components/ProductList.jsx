import React from 'react'
import ProductCard from './ProductCard'

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: false }
]

const ProductList = ({onAddToCart, selectedCategory}) => {
  const filteredproducts = selectedCategory === 'all'
  ? sampleProducts
  : sampleProducts.filter(
    (product) => product.category.toLowerCase() === selectedCategory.toLowerCase())
  return (
    <div>
      <h2>Available Products</h2>
      {filteredproducts.length === 0 ? (
        <p>No products available</p>
      ) : (
        filteredproducts.map((product) => (
        <ProductCard
         key={product.id} 
         product={product}
         onAddToCart={onAddToCart} 
         />
      ))
    )}
    </div>
  )
}

export default ProductList
