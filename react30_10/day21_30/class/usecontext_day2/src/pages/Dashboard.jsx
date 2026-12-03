import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const { datas } = useContext(AuthContext)

  const navigate  = useNavigate()
  
  //console.log(datas);


  const handleClick = () => {


    localStorage.removeItem("isActive")
    navigate("/")
    
  };
  

  return (
    <>
      Welcome {datas.name}
      <button onClick={handleClick}>LogOut</button>
    </>
  );
};

export default Dashboard;