import { Navigate } from "react-router-dom";

const ProtectRoute = ({children}) => {
     const getDatas = JSON.parse(localStorage.getItem("isActive"))
    if(!getDatas){
      return <Navigate to={"/"}/>//vera brower protect panna 1st register or login backend use panna protect route only front login,regiater,dashboard podhum but backwnd protext route include
     }
   return children
 };

export default ProtectRoute;