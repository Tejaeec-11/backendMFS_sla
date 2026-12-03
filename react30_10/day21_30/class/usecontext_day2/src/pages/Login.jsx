import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate()

  const [mydatas,setMyDatas] = useState({useremail:"",userpassword:""})

 
  const handleChange = (e) => {

     setMyDatas((p)=>({...p,[e.target.name]:e.target.value}))
    
  };

  const handleSUbmit = (e) => {
     
    e.preventDefault()

    
    const getDatas = JSON.parse(localStorage.getItem("authdatas")) || []

   const finding =  getDatas.find((e, i) => e.email == mydatas.useremail && e.password == mydatas.userpassword)
    
    if (!finding) {
      alert("Invalid User")
      return
   }

    
    alert("Successfully Login...")

    setMyDatas({ useremail: "", userpassword: "" })

    localStorage.setItem("isActive",JSON.stringify(finding))
    
    navigate("/dashboard")

    
  };

  return (
    <>
      <form onSubmit={handleSUbmit}>
       
      <input type="email" placeholder="Enter the email" name="useremail" onChange={handleChange} value={mydatas.useremail} />
      <input type="password" placeholder="Enter the password" name="userpassword" onChange={handleChange} value={mydatas.userpassword} />
      <input type="submit" value={"Login"} />
      </form>
    </>
  );
};

export default Login;