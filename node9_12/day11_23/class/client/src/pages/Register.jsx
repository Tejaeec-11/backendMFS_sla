import { useState } from "react";
import axios from 'axios'
const Register = () => {

  const [userdatas,setUserDatas] = useState({username:"",useremail:"",userpassword:""})


  const handleChange = (e) => {
     
       const adding = {...userdatas,[e.target.name]:e.target.value}
       
       setUserDatas(adding)
  };


  const handleSubmit = async(e) => {

   e.preventDefault()

    try {

       const res = await axios.post("http://localhost:5000/api/auth/register",userdatas) 
        
        alert(res.data.msg) 

        setUserDatas({username:"",useremail:"",userpassword:""})


    } catch (error) {

         alert(error.response.data.msg)
        
    }


    
  };


  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" value={userdatas.username} onChange={handleChange} placeholder="Enter the Name" />
        <input type="email" name="useremail" value={userdatas.useremail} onChange={handleChange} placeholder="Enter the Email" />
        <input type="password" name="userpassword" value={userdatas.userpassword} onChange={handleChange} placeholder="Enter the Password" />
        <input type="submit" value={"Register"} />
      </form>
    </>
  );
};

export default Register;