 import { useCallback, useEffect, useMemo, useState } from "react";
 import { useReducer } from "react";

// const App = () => {
//   const [showDatas, setShowDatas] = useState([])
//   const [search, setSearch] = useState("")
//   const [carts, setCarts] = useState([])
//   const [total,setTotal] = useState("")

//   const fetchData = async () => {
//     try {
//       const res = await fetch("https://dummyjson.com/products")
//       const datas = await res.json()
//       const key = Object.keys(datas).find((e) => Array.isArray(datas[e]))
//       setShowDatas(datas[key])
//     } catch (error) {

//       alert('eror',error)
//       }
//    }

//   useEffect(() => {
//     fetchData()
//   }, [])
  

//   const handleChange = (e) => {
//     setSearch(e.target.value)
//   };
  
//   const serachFilter = useMemo(() => {
//     let copy = [...showDatas]
//     copy = copy.filter((e, i) => e.title.toLowerCase().includes(search.toLowerCase()))
//       return copy
//   }, [showDatas, search])
  
//   const addtocart = useCallback((datas) => {
//     setCarts((p)=>[...p,datas])
//   }, [carts])
  
//   const buynow = useCallback((datas) => {
//   let datasnew = [...datas]
//   datasnew = datasnew.reduce((a, e) => a + e.price, 0)
//   setTotal(datasnew)
//     setCarts([])
//   },[])

//  return (
//     <>
//       <div><h3>Show Products</h3>
//         Carts Count {carts.length}<br /><br />
//         <div><input type="text" onChange={handleChange} /></div>
//         {serachFilter.map((e) => (
//           <div key={e.id}>
//             <h2>{e.title}</h2>
//             <p>{e.price}</p>
//             <button onClick={()=>addtocart(e)}>Add to Cart</button>
//           </div>
//         ))}
//       </div><hr />
//       <div>Carts Datas</div>
//       <div>
//         {carts.map((e,i) => (
//           <div key={i}>
//             <h3>{e.title}</h3>
//             <p>{e.price }</p>
//            </div>
//         ))}
//         <div><button onClick={() => buynow(carts)}>Buy Now</button>
//           <h1>{ total}</h1>
//         </div>
//       </div>
//     </>
//   );
// };
// export default App; //task1

//----------------------------------------------------------------------------------------------------------------------------//

//task2 usereduce using panni count program---------------------------------------------
// const reducer = (state,action) => {
// } syntax

const App = () => {
  let init = 0//step 2 write reduce code
  const reducer = (count, action) => {//action=dispatch=setterstate,init=state=countboth
  console.log('count',count);
  console.log('action',action);
  
  switch (action.type) {
    case "inc":
      return count + 1;
    
    case "DEC":
      return count - 1;
    
    case "RESET":
      return 0
    
    default:
      return init
  }

};
//const [state,dispatch] = useReducer(reducer function,initvalue(state))//dispatch = setter () in state 
  const [count,dispatch] = useReducer(reducer,init)//step 1 write this int=inti=count, dispatch=setterstate,reducer=syntax app mela,usereducer() is a ()
return (
    <>
       <h1>{count}</h1>{/*step 3 write ui */}
       <button onClick={()=>dispatch({type:"inc"})}>Increment</button>
       <button onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
       <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </>
  );
};

export default App;