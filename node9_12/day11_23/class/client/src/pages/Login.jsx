import { useState } from "react";
import axios from 'axios'
const Login = () => {

  const [userdatas,setUserDatas] = useState({useremail:"",userpassword:""})


  const handleChange = (e) => {
     
       const adding = {...userdatas,[e.target.name]:e.target.value}
       
       setUserDatas(adding)
  };


  const handleSubmit = async(e) => {

   e.preventDefault()

    try {

       const res = await axios.post("http://localhost:5000/api/auth/login",userdatas) 
        
        alert(res.data.msg) 

        console.log(res.data.checkEmail);
        

        setUserDatas({useremail:"",userpassword:""})


    } catch (error) {

         alert(error.response.data.msg)
        
    }


    
  };


  return (
    <>
      <form onSubmit={handleSubmit}>
        
        <input type="email" name="useremail" value={userdatas.useremail} onChange={handleChange} placeholder="Enter the Email" />
        <input type="password" name="userpassword" value={userdatas.userpassword} onChange={handleChange} placeholder="Enter the Password" />
        <input type="submit" value={"Login"} />
      </form>
    </>
  );
};

export default Login;