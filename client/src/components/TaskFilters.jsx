export default function TaskFilters({ filters, setFilters }) {
  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="filters">
      <input
        type="text"
        name="search"
        placeholder="🔍 Search by title..."
        value={filters.search}
        onChange={change}
      />
      <select name="status" value={filters.status} onChange={change}>
        <option value="">All Statuses</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <select name="priority" value={filters.priority} onChange={change}>
        <option value="">All Priorities</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select name="sort" value={filters.sort} onChange={change}>
        <option value="asc">Due date: Earliest first</option>
        <option value="desc">Due date: Latest first</option>
      </select>
    </div>
  );
}
