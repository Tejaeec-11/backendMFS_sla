import { useEffect, useMemo, useState } from "react";

const SerachProcess = () => {
    console.log('running');
    const [saveDatas, setSaveDatas] = useState([])
    const [search, setSearch] = useState("")
    const [theme,setTheme] = useState(false)

    const getDatas = async () => {
      try {
          const res = await fetch("https://dummyjson.com/products")
          const change = await res.json()
          const key = Object.keys(change).find((e) => Array.isArray(change[e]))//for all api code idu and only map e.title chnage agum
          //console.log(change[key]);
          setSaveDatas(change[key])
        } catch (error) {
        console.log(error);
        }
  }  
  useEffect(() => {
     getDatas()//getdatas useeffect call pann aloop agadhu sideeffect aviod panna state use kela call panna error vaeum so 
    }, [])
    
const computedData = useMemo(() => {//use memoexpresiion pot RETURN 
     let copy = [...saveDatas]   
     copy = copy.filter((e, i) => e.title.toLowerCase().includes(search.toLocaleLowerCase()))//**line type pana serach smal letter varum */
return  copy  
    },[saveDatas,search])

    return (
      <><div>{theme?"Dark":"Light"}</div>
          <button onClick={()=>setTheme((p)=>!p)}>Theme Chnage</button>
          <div>
              <input type="text" placeholder="Search" onChange={(e)=>setSearch(e.target.value)}  />
              {computedData.map((e) => (
                  <div key={e.id}>
                      <h3>{e.title}</h3>
                      <p>{ e.price}</p>
                  </div>
              ))}
          </div></>
  );
};

export default SerachProcess;