
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Profile = () => {

  const { theme } = useContext(ThemeContext);

  return (
    <>
      <h1>Profile Page</h1>
      <h2>Current Theme: {theme}</h2>
    </>
  );
};

export default Profile;
