import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from './context/AuthContext';
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import ComplaintTable from './components/ComplaintTable';
import ComplaintModal from './components/ComplaintModal';
import {
  getComplaints,
  createComplaint,
  updateComplaint,
  deleteComplaint,
} from './services/complaintService';

function App() {
  const { user, authLoading, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchComplaints = async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError('');
      const response = await getComplaints();
      setComplaints(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchComplaints();
    } else {
      setComplaints([]);
    }
  }, [user]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.location || '').toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesPriority =
        priorityFilter === 'All' || item.priority === priorityFilter;

      return (
        matchesSearch && matchesCategory && matchesStatus && matchesPriority
      );
    });
  }, [complaints, searchQuery, categoryFilter, statusFilter, priorityFilter]);

  if (authLoading) {
    return (
      <div className="state-box" style={{ marginTop: '4rem' }}>
        <div className="spinner" />
        <p>Restoring session...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  const handleOpenCreate = () => {
    setEditingComplaint(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (complaint) => {
    setEditingComplaint(complaint);
    setModalOpen(true);
  };

  const handleModalSubmit = async (formData) => {
    try {
      setSubmitting(true);
      setError('');
      setSuccessMsg('');
      if (editingComplaint) {
        const res = await updateComplaint(editingComplaint._id, formData);
        setComplaints((prev) =>
          prev.map((item) =>
            item._id === editingComplaint._id ? res.data : item
          )
        );
        setSuccessMsg('Complaint updated successfully.');
      } else {
        const res = await createComplaint(formData);
        setComplaints((prev) => [res.data, ...prev]);
        setSuccessMsg('Complaint submitted successfully.');
      }
      setModalOpen(false);
      setEditingComplaint(null);
    } catch (err) {
      setError(err.message || 'Failed to save complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      setError('');
      setSuccessMsg('');
      const res = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
      setSuccessMsg(`Status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint?'
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      setSuccessMsg('');
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setSuccessMsg('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setPriorityFilter('All');
  };

  return (
    <div className="app-layout">
      <Sidebar
        user={user}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onNewComplaint={handleOpenCreate}
        onLogout={logout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              &#9776;
            </button>
            <div>
              <h1>
                {isAdmin
                  ? activeTab === 'dashboard'
                    ? 'Admin Dashboard'
                    : 'All Student Complaints'
                  : activeTab === 'dashboard'
                    ? 'Student Dashboard'
                    : 'My Complaints'}
              </h1>
              <p>
                {isAdmin
                  ? 'Review, prioritize, and resolve campus complaints.'
                  : 'Submit and track your campus maintenance requests.'}
              </p>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={fetchComplaints}
              disabled={loading}
            >
              Refresh
            </button>
            {!isAdmin && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleOpenCreate}
              >
                + New Complaint
              </button>
            )}
          </div>
        </header>

        {error && (
          <div className="alert-error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError('')}>
              &times;
            </button>
          </div>
        )}

        {successMsg && (
          <div className="alert-success" role="status">
            <span>{successMsg}</span>
            <button type="button" onClick={() => setSuccessMsg('')}>
              &times;
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && <StatsCards complaints={complaints} />}

        <section className="panel">
          <div className="panel-header">
            <h2>
              {isAdmin ? 'All Complaints' : 'My Complaints'} (
              {filteredComplaints.length})
            </h2>
          </div>

          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            onReset={handleResetFilters}
          />

          <ComplaintTable
            complaints={filteredComplaints}
            isAdmin={isAdmin}
            loading={loading}
            updatingId={updatingId}
            deletingId={deletingId}
            onStatusChange={handleStatusChange}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <ComplaintModal
        isOpen={modalOpen}
        isAdmin={isAdmin}
        initialData={editingComplaint}
        submitting={submitting}
        onClose={() => {
          setModalOpen(false);
          setEditingComplaint(null);
        }}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}

export default App;
