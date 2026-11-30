import React, { useContext } from 'react'
import CounterContext from '../context/CounterContext'

const Counter = () => {
     const { count, handleClick } = useContext(CounterContext)
  return (
   <>
   <div>
     <h1>App {count}</h1>
      <button onClick={handleClick}>Increment</button>
   </div>
   </>
  )
}

export default Counter