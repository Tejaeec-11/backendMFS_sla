import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import Contact from "../components/Contact";
import About from "../components/About";
import NavBar from "../components/NavBar";

const AppRoutes = () => {
  return (
    <>
      <NavBar/>
     <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes> 
    </>
  );
};

export default AppRoutes;