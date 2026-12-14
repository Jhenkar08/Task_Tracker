import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import StatCard from "../components/StatCard.jsx";
import { isOverdue } from "../components/TaskCard.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => setError(errMsg(err)))
      .finally(() => setLoading(false));
  }, []);

  const count = (s) => tasks.filter((t) => t.status === s).length;
  const overdue = tasks.filter(isOverdue).length;
  const upcoming = tasks
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Hello, {user?.name} 👋</h1>
          <p className="muted">Here is an overview of your tasks</p>
        </div>
        <Link to="/tasks" className="btn btn-primary">
          Manage Tasks
        </Link>
      </div>

      {error && <div className="alert">{error}</div>}
      {loading ? (
        <p className="muted">Loading...</p>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard label="Total Tasks" value={tasks.length} color="blue" />
            <StatCard label="Pending" value={count("Pending")} color="orange" />
            <StatCard label="In Progress" value={count("In Progress")} color="purple" />
            <StatCard label="Completed" value={count("Completed")} color="green" />
            <StatCard label="Overdue" value={overdue} color="red" />
          </div>

          <div className="panel">
            <h2>Upcoming Tasks</h2>
            {upcoming.length === 0 ? (
              <p className="muted">No upcoming tasks. 🎉</p>
            ) : (
              <ul className="upcoming">
                {upcoming.map((t) => (
                  <li key={t._id}>
                    <span>{t.title}</span>
                    <span className={isOverdue(t) ? "due overdue" : "due"}>
                      {new Date(t.dueDate).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
