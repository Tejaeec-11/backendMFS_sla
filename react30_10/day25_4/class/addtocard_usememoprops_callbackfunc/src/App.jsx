import React from 'react'
import ProductFetching from './components/ProductFetching'
import ShopApp from './projectshopaddtocard/ShopApp'

const App = () => {
  return (
    <>
      <ProductFetching />
      {/* <ShopApp /> */} {/*project2 useing react-router-dom,usecallback,memo=props */}

    </>
  )
}

export default App
// Your component flow
//  ||
// App.jsx
//  |
// ProductFetching.jsx=Fetch products, search products, add to carts
//  |
// ProductListing.jsx=Display products
//  |
// AddToCarts.jsx=Cart and Buy Now
//  |
// NavBar.jsx