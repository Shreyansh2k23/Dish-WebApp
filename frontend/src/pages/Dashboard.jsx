import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import DishCard from "../components/DishCard";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const socket = io(backendUrl); // Replace with your backend URL

function Dashboard() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDishes = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/dishes`);
      setDishes(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDishes();

    socket.on("dishUpdated", () => {
      fetchDishes();
    });

    return () => {
      socket.off("dishUpdated");
    };
  }, []);

  const togglePublish = async (id) => {
    try {
      await axios.patch(`${backendUrl}/api/dishes/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="container">
      <h1>🍽️ Dish Dashboard</h1>

      <div className="grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish._id}
            dish={dish}
            togglePublish={togglePublish}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;