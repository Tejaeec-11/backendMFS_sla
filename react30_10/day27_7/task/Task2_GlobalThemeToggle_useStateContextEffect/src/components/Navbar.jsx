
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {

  const { theme, handleClick } = useContext(ThemeContext);

  return (
    <>
      <h2>Navbar</h2>
      <h3>Current Theme: {theme}</h3>

      <button onClick={handleClick}>Toggle Theme</button>
    </>
  );
};

export default Navbar;
