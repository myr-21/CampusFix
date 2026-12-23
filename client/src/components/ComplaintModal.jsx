import React, { useEffect, useState } from 'react';

const CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Internet',
  'Cleanliness',
  'Infrastructure',
  'Other',
];

const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'In Progress', 'Resolved'];

const INITIAL_FORM = {
  title: '',
  description: '',
  category: 'Electrical',
  location: '',
  priority: 'Medium',
  status: 'Pending',
  adminRemarks: '',
};

function ComplaintModal({
  isOpen,
  isAdmin,
  initialData,
  submitting,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setValidationError('');
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        category: initialData.category || 'Electrical',
        location: initialData.location || '',
        priority: initialData.priority || 'Medium',
        status: initialData.status || 'Pending',
        adminRemarks: initialData.adminRemarks || '',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    const trimmedDescription = formData.description.trim();
    const trimmedLocation = formData.location.trim();

    if (!trimmedTitle || !trimmedDescription || !trimmedLocation) {
      setValidationError(
        'Title, description, and location cannot be empty or whitespace only.'
      );
      return;
    }

    setValidationError('');
    const payload = {
      title: trimmedTitle,
      description: trimmedDescription,
      category: formData.category,
      location: trimmedLocation,
      priority: formData.priority,
    };

    if (isAdmin && initialData) {
      payload.status = formData.status;
      payload.adminRemarks = formData.adminRemarks.trim();
    }

    onSubmit(payload);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{initialData ? 'Edit Complaint' : 'New Complaint'}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {validationError && (
            <div className="alert-error" role="alert">
              <span>{validationError}</span>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              type="text"
              required
              maxLength={100}
              placeholder="e.g., Broken projector in Room 204"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="location">Location / Department</label>
            <input
              id="location"
              name="location"
              type="text"
              required
              maxLength={120}
              placeholder="e.g., CS Block, 2nd Floor, Lab 3"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              maxLength={1000}
              placeholder="Describe the issue in detail..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            {isAdmin && initialData && (
              <div className="form-field">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {isAdmin && initialData && (
            <div className="form-field">
              <label htmlFor="adminRemarks">Admin Remarks</label>
              <textarea
                id="adminRemarks"
                name="adminRemarks"
                rows={2}
                maxLength={500}
                placeholder="Add resolution notes or updates for the student..."
                value={formData.adminRemarks}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting
                ? 'Saving...'
                : initialData
                  ? 'Update Complaint'
                  : 'Submit Complaint'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ComplaintModal;
