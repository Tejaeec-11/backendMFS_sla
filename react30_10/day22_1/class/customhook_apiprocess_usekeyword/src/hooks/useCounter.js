import { useState } from "react"

const useCounter = (init) => { //idu counter logic ida counter jsx use panna 
  const [count, setCount] = useState(init)

  const increment = () => {
  setCount((p) => p + 1)
  }

  const decrement = () => {
  setCount((p) => p - 1)
  }

  const reset = () => {
  setCount(0)
  }
  return { count, increment, decrement, reset }//return panna tha screen theirum obj kula pass panna easy irukum
}
export default useCounter