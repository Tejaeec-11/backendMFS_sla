import React, { useCallback, useMemo, useState } from "react";
import NavBar from "./NavBar";

const AddToCarts = ({ mydatas,setter }) => {
 
   const [order, setOrder] = useState([])
   
  const buyNow = () => {
  setOrder(mydatas)
  setter([])
  };
  console.log(order);
  
  const total = useMemo(() => {
  return order.reduce((a,e)=>a+e.price,0)
  },[order])

  //console.log(mydatas);
  const count = mydatas.length
return (
    <>
     <NavBar count={count} />
     <h1>{ total}</h1>
     <div>{mydatas.map((e,i) => (
          <div key={i}>
            <h1>{e.title}</h1>
            <p>{e.price}</p>
            
          </div>
        ))}
        {mydatas.length == 0 ? "" : <button onClick={buyNow}>BUY Now</button>}
        </div>
      </>
  );
};

export default React.memo(AddToCarts);
// usememo useCallback
// useEffect Props