import React from 'react';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

function ComplaintTable({
  complaints,
  isAdmin,
  loading,
  updatingId,
  deletingId,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading complaints...</p>
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="state-box">
        <h3>No complaints found</h3>
        <p>Try adjusting your filters or create a new complaint.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="complaint-table">
        <thead>
          <tr>
            <th>Title & Details</th>
            {isAdmin && <th>Student</th>}
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => {
            const canStudentModify = !isAdmin && complaint.status === 'Pending';
            const canEdit = isAdmin || canStudentModify;
            const canDelete = isAdmin || canStudentModify;

            return (
              <tr key={complaint._id}>
                <td className="cell-title">
                  <strong>{complaint.title}</strong>
                  <p>{complaint.description}</p>
                  <span className="meta-line">
                    Location: {complaint.location || 'N/A'}
                  </span>
                  {complaint.adminRemarks && (
                    <div className="admin-remark">
                      Admin Note: {complaint.adminRemarks}
                    </div>
                  )}
                </td>
                {isAdmin && (
                  <td className="cell-student">
                    <strong>{complaint.createdBy?.name || 'Student'}</strong>
                    <span>{complaint.createdBy?.email || ''}</span>
                  </td>
                )}
                <td>
                  <span className="badge badge-category">
                    {complaint.category}
                  </span>
                </td>
                <td>
                  <span
                    className={`badge badge-priority-${complaint.priority.toLowerCase()}`}
                  >
                    {complaint.priority}
                  </span>
                </td>
                <td>
                  {isAdmin ? (
                    <select
                      className={`status-select status-${complaint.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                      value={complaint.status}
                      disabled={updatingId === complaint._id}
                      onChange={(e) =>
                        onStatusChange(complaint._id, e.target.value)
                      }
                      aria-label={`Update status for ${complaint.title}`}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span
                      className={`badge status-${complaint.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                    >
                      {complaint.status}
                    </span>
                  )}
                </td>
                <td className="cell-date">
                  {new Date(complaint.createdAt).toLocaleDateString()}
                </td>
                <td className="cell-actions">
                  {canEdit && (
                    <button
                      type="button"
                      className="btn btn-small btn-outline"
                      onClick={() => onEdit(complaint)}
                    >
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      className="btn btn-small btn-danger"
                      disabled={deletingId === complaint._id}
                      onClick={() => onDelete(complaint._id)}
                    >
                      {deletingId === complaint._id ? 'Deleting...' : 'Delete'}
                    </button>
                  )}
                  {!canEdit && !canDelete && (
                    <span className="meta-line">Locked</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintTable;
