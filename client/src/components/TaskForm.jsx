import { useState } from "react";
import api, { errMsg } from "../api.js";

const toInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");

export default function TaskForm({ task, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    dueDate: toInput(task?.dueDate),
    priority: task?.priority || "Medium",
    status: task?.status || "Pending",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Title is required");
    if (!form.dueDate) return setError("Due date is required");
    setSaving(true);
    try {
      if (task) await api.put(`/tasks/${task._id}`, form);
      else await api.post("/tasks", form);
      onSaved();
    } catch (err) {
      setError(errMsg(err));
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{task ? "Edit Task" : "Add Task"}</h2>
        {error && <div className="alert">{error}</div>}

        <label>Title</label>
        <input name="title" value={form.title} onChange={change} maxLength={120} autoFocus />

        <label>Description</label>
        <textarea name="description" rows="3" value={form.description} onChange={change} />

        <div className="row">
          <div>
            <label>Due Date</label>
            <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
          </div>
          <div>
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={change}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <label>Status</label>
        <select name="status" value={form.status} onChange={change}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : task ? "Update Task" : "Add Task"}
          </button>
        </div>
      </form>
    </div>
  );
}
