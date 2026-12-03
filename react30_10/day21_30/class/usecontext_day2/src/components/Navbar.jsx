import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Navbar = () => {

  // const [auth,setAuth] = useState(false)

  const { datas } = useContext(AuthContext)
  
  // if (datas) {
  //   setAuth(true)
  // }

  return (
    <>
        <div>
              <div>
               Logo   
              </div>
        <div>
          
          {datas?<Link>{datas.useremail}</Link>:<Link to={"/"}>Login</Link>}
                  
                  <Link to={"/dashboard"}>DashBoard</Link>
              </div>
      </div>
    </>
  );
};

export default Navbar;