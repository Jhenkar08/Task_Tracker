import { useCallback, useEffect, useState } from "react";
import api, { errMsg } from "../api.js";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskFilters from "../components/TaskFilters.jsx";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "", sort: "asc" });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const params = {};
      Object.entries(filters).forEach(([k, v]) => v && (params[k] = v));
      const { data } = await api.get("/tasks", { params });
      setTasks(data);
      setError("");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce search typing
    return () => clearTimeout(t);
  }, [load]);

  const openAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    setShowForm(true);
  };

  const handleSaved = () => {
    setShowForm(false);
    setEditing(null);
    load();
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const handleComplete = async (task) => {
    try {
      await api.put(`/tasks/${task._id}`, { status: "Completed" });
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>My Tasks</h1>
          <p className="muted">{tasks.length} task(s) shown</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Task
        </button>
      </div>

      <TaskFilters filters={filters} setFilters={setFilters} />
      {error && <div className="alert">{error}</div>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : tasks.length === 0 ? (
        <div className="empty">No tasks found. Click "Add Task" to create one.</div>
      ) : (
        <div className="task-grid">
          {tasks.map((t) => (
            <TaskCard
              key={t._id}
              task={t}
              onEdit={openEdit}
              onDelete={handleDelete}
              onComplete={handleComplete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm task={editing} onClose={() => setShowForm(false)} onSaved={handleSaved} />
      )}
    </div>
  );
}
