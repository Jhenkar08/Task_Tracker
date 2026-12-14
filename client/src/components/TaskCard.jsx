const fmt = (d) =>
  new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

export const isOverdue = (t) =>
  t.status !== "Completed" && new Date(t.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

export default function TaskCard({ task, onEdit, onDelete, onComplete }) {
  const overdue = isOverdue(task);
  const statusClass = task.status.toLowerCase().replace(" ", "-");

  return (
    <div className={`task-card ${task.status === "Completed" ? "done" : ""}`}>
      <div className="task-head">
        <h3>{task.title}</h3>
        <span className={`badge prio-${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-meta">
        <span className={`badge status-${statusClass}`}>{task.status}</span>
        <span className={overdue ? "due overdue" : "due"}>
          📅 {fmt(task.dueDate)} {overdue && "(Overdue)"}
        </span>
      </div>
      <div className="task-actions">
        {task.status !== "Completed" && (
          <button className="btn btn-success btn-sm" onClick={() => onComplete(task)}>
            ✓ Complete
          </button>
        )}
        <button className="btn btn-outline btn-sm" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </div>
  );
}
