
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Home = () => {

  const { theme } = useContext(ThemeContext);

  return (
    <>
      <h1>Home Page</h1>
      <h2>Current Theme: {theme}</h2>
    </>
  );
};

export default Home;
