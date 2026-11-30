import { Routes, Route, Link } from "react-router-dom";
import FormHandling from '../components/FormHandling'
import Counter from '../components/Counter'

const AppRoutes = () => {
  return (
    <>
      <nav className="flex justify-center gap-6 p-5 bg-blue-600 text-white">
        <Link to="/">Counter</Link>
        <Link to="/form">Form Handling</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/form" element={<FormHandling />} />
      </Routes>
    </>
  );
};
export default AppRoutes
