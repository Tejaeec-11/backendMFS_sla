import { useCallback, useEffect, useState } from "react"

const UseCallBackProcess = () => {
     // const timer =useCallback(()=>{
  //    //function logic synnatx for usecallback
  // },[])
  const [count,setCount] = useState(0)
  const [theme,setTheme] = useState(false)
 
  const increment = ()=>{ console.log("rendering1");
  setCount((p)=>p+1)
  }
  const data = useCallback(()=>{
      increment()
  },[increment])
  console.log("rendering");
  
  return (
   <>
   <h1> {count}</h1> 
   <button onClick={data}>count increase</button>
   <div>{theme?"Dark":"Light"}</div>
   <button onClick={()=>setTheme((p)=>!p)}>{theme?"Light":"Dark"}</button>
   </>
  )
}

export default UseCallBackProcess

//<button onClick={()=>setCount((p)=>p+1)}>count increase</button> short method