
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export const AuthProvider = ({children}) => {

  const [datas, setDatas] = useState({})
  const navigat = useNavigate()
  
  const getlocal = () => {
    const getDatas = JSON.parse(localStorage.getItem("isActive"))

   
    

    if (!getDatas) {
      alert("User not a valid user")
      navigat("/")
    }
    
    
     setDatas(getDatas)
  
  }

  
   
  useEffect(() => {
  getlocal()
},[])



  return (
    <>
      <AuthContext.Provider value={{ datas }}>
        {children}
      </AuthContext.Provider>
    </>
  );
};
export default AuthProvider;