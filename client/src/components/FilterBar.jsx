import React from 'react';

const CATEGORIES = [
  'All',
  'Electrical',
  'Plumbing',
  'Internet',
  'Cleanliness',
  'Infrastructure',
  'Other',
];

const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved'];
const PRIORITIES = ['All', 'Low', 'Medium', 'High'];

function FilterBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  onReset,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group filter-search">
        <input
          type="text"
          placeholder="Search by title, description, or location..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search complaints"
        />
      </div>

      <div className="filter-group">
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          aria-label="Filter by status"
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status === 'All' ? 'All Statuses' : status}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <select
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
          aria-label="Filter by priority"
        >
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority === 'All' ? 'All Priorities' : priority}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="btn btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

export default FilterBar;
