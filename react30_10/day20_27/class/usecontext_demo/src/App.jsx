import React, { useContext } from 'react'

import NavBar from './components/NavBar'
import AppRoutes from './routes/AppRoutes'

const App = () => {
return (
    <>
    
    <AppRoutes/>
    </>
  )
}

export default App
//http://localhost:5173 pag1
//http://localhost:5173/cards page2 run this both seperate



//basic1 increase code of usestate
// import React, { useState } from 'react'
// const App = () => {
//   const [count,setCount] = useState(0)
//   return (
//    <>
//    <div>
//     <h1>{count}</h1>
//     <button onClick={()=>setCount((p)=>p+1)}>increment</button>
//    </div>
//    </>
//   )
// }

// export default App