import { useEffect, useState } from "react"

const useFetchDatas = (url) => {//logic fetch url try catch 4 line code write there

    const [saveData, setSaveData] = useState([])

    const fetchData = async () => {
     try {
        const res = await fetch(url)
        const changeData = await res.json()
        console.log('changeData', changeData);
        //key use url change pannala logic work only render change e.title or e.user
        const key = Object.keys(changeData).find((e) => Array.isArray(changeData[e]))
        console.log('key', key);
        setSaveData(changeData[key])
    }catch (error) {
       console.log(error);
}}
useEffect(() => {//fetchData() normal call panna loop agum so side effect maintain panna useeffect
    fetchData()
    }, [])
  //console.log(saveData);

  return { saveData }//return screen theriya

}
export default useFetchDatas