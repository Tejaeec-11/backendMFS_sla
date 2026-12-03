import { useEffect, useState } from "react";
import useFetchDatas from "../hooks/UseFetchData";

const FetchDatas = () => {          //or("https://dummyjson.com/users") enga url change panna affext agadhu bcoz logic vera inga apply operation tha iduku e.username ,e.useremail change pannanum 
  const { saveData } = useFetchDatas("https://dummyjson.com/products")//retrun panna call pannu const 
  //console.log(saveData);consel therium but screen theriya render panro map use panni ingore consolelog line
  return (
    <>
      <div>{saveData.map((e) => (//
            <div key={e.id}>
            <h2>{e.title}</h2>
            <p>{ e.price}</p>
            </div>
            ))}
      </div>
    </>
  );
};

export default FetchDatas;