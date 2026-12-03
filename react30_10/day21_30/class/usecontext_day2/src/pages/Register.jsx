import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate()

  const [mydatas,setMyDatas] = useState({username:"",useremail:"",userpassword:""})

 
  const handleChange = (e) => {

     setMyDatas((p)=>({...p,[e.target.name]:e.target.value}))
    
  };

  const handleSUbmit = (e) => {
     
    e.preventDefault()

    const obj = { id: Date.now(), name: mydatas.username, email: mydatas.useremail, password: mydatas.userpassword }
    
    const getDatas = JSON.parse(localStorage.getItem("authdatas")) || []

    getDatas.push(obj)

    localStorage.setItem("authdatas", JSON.stringify(getDatas))
    
    alert("Successfully Resgister")

    setMyDatas({ useremail: "", username: "", userpassword: "" })
    
    navigate("/")

    
  };

  return (
    <>
      <form onSubmit={handleSUbmit}>
        <input type="text" placeholder="Enter the name" name="username" onChange={handleChange} value={mydatas.username} />
      <input type="email" placeholder="Enter the email" name="useremail" onChange={handleChange} value={mydatas.useremail} />
      <input type="password" placeholder="Enter the password" name="userpassword" onChange={handleChange} value={mydatas.userpassword} />
      <input type="submit" value={"Register"} />
      </form>
    </>
  );
};

export default Register;