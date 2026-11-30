import React, { useContext } from 'react'
import CounterContext from '../context/CounterContext'

const AddToCards = () => {
    const {count,handleClick} =  useContext(CounterContext)
  return (
  <>
  <div>
    <div><p>{count}</p><p>Product Name</p><h1>Price</h1>
    <button onClick={handleClick}>Add To Card</button></div>
    </div>
  </>
  )
}

export default AddToCards