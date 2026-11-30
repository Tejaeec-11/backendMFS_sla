import React, { useContext } from 'react'
import CounterContext from '../context/CounterContext'
import { Link } from 'react-router-dom'

const NavBar = () => {

  const { count } = useContext(CounterContext)

  return (
    <>
     <div>
      <div>LOGO</div>
      <div>
        <Link to={"/"}>Home</Link>
         <Link to={"/cards"}>Products</Link>
          <Link>{count}</Link>
      </div>
     </div>
    </>
  )
}

export default NavBar
//add to card in amazon product add then cards add 1 extraa count increase