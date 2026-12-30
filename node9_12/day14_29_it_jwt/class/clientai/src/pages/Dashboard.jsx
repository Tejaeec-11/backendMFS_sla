import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Dashboard = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {

    const fetchUser = async () => {

      try {

        const res = await api.get("/dashboard");

        setUser(res.data.user);

      } catch (error) {

        if (error.response?.status === 401) {
          navigate("/login", { replace: true });
        } else {
          setError("Unable to load dashboard");
        }

      }
    };

    fetchUser();

  }, [navigate]);

  const handleLogout = async () => {

    try {

      const res = await api.post("/logout");

      setUser(null);

      alert(res.data.message);

      navigate("/login", { replace: true });

    } catch (error) {

      alert("Logout failed");

    }
  };

  if (error) {
    return <p>{error}</p>;
  }

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div>

      <h1>Welcome {user.name}</h1>

      <p>User ID: {user.id}</p>

      <p>Email: {user.email}</p>

      <p>
        Joined Date:
        {new Date(user.createdAt).toLocaleDateString()}
      </p>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
};

export default Dashboard;