import { useCallback, useEffect, useMemo, useState } from "react";
import ProductListing from "./ProductListing";
import AddToCarts from "./AddToCarts";

const ProductFetching = () => {

    const [search,setSearch] = useState("")
    
    const [products,setProducts] = useState([])
    const [carts,setCarts] = useState([])
    const fetchingProdcts = async () => {
        
      try {
          const res = await fetch("https://dummyjson.com/products")
          const datasChange = await res.json()
          const key = Object.keys(datasChange).find((e) => Array.isArray(datasChange[e]))
          setProducts(datasChange[key])
      } catch (error) {
        console.log('Error',error);
      }}; 

    useEffect(() => {
    fetchingProdcts()
    }, [])
    
    const addtocarts = useCallback((datas) => {
    setCarts((p)=>[...p,datas])
      }, []);
     
    const handleChange = useCallback((e) => {
    setSearch(e)
    },[]);
    
    let copy = [...products]

    const serachProcess = useMemo(() => {
        return copy = copy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
    },[search])
return (
      <>
          <div><AddToCarts mydatas = {carts} setter = {setCarts}  /></div>
          <div>
              <input type="text" onChange={(e)=>handleChange(e.target.value)} />
              {copy.map((e) => (
                 <ProductListing key={e.id} datas={e} addtocarts = {addtocarts}   />
             ))} 
          </div>
        </>
  );
};

export default ProductFetching;