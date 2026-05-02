import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {tasks.map(t => (
        <div key={t._id}>
          <h3>{t.title}</h3>
          <p>{t.status}</p>
        </div>
      ))}
    </div>
  );
}