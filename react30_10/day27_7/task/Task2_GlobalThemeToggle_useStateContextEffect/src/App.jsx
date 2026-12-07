import ThemeProvider from "./provider/ThemeProvider";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <>
      <ThemeProvider>
        <Navbar />
        <Home />
        <Profile />
      </ThemeProvider>
    </>
  );
};

export default App;
