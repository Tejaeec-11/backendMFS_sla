import React from 'react'
import ProductManagement from './components/ProductManagement'
import CounterWithoutCallback from './components/CounterWithoutCallback'
import CounterWithCallback from './components/CounterWithCallback'

const App = () => {
  return (
   <>
   <ProductManagement/><hr />
   <CounterWithCallback />{/*compare with without but with is important without ingore jsut know */}<hr />
   <CounterWithoutCallback />
  </>
  )
}

export default App

// 3. Understand where useMemo is used
// useMemo	Purpose	Dependencies
// First	Search and category filter	[search, category]
// Second	Sort products	[filteredProducts, sort]
// Third	Calculate total price	[sortedProducts]

// How to verify in console
// Open browser → Inspect → Console.

// Try these actions:
// Action	Which calculation runs?
// Type product name	Search + Filter, Sort, Total
// Change category	Search + Filter, Sort, Total
// Change sorting	Sort, Total
// Change theme	None
// Initial render	All three

// Important: React StrictMode in development may execute calculations more than once. That is normal.
// 4. Concepts to remember
// - useMemo() – caches a calculated value.
// - filter() – filters products.
// - sort() – sorts products.
// - reduce() – calculates total price.
// - spread operator – [...filteredProducts] creates a copy before sorting.
// - console.log() – verifies when calculations execute.
// Main objective: When you change only the theme, the search, sorting and total-price calculations should not run again.