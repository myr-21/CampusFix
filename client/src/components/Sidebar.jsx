import React from 'react';

function Sidebar({
  user,
  activeTab,
  onSelectTab,
  onNewComplaint,
  onLogout,
  isOpen,
  onClose,
}) {
  const isAdmin = user?.role === 'admin';
  const navItems = [
    { id: 'dashboard', label: isAdmin ? 'Admin Dashboard' : 'My Dashboard' },
    { id: 'complaints', label: isAdmin ? 'All Complaints' : 'My Complaints' },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-badge">CF</div>
          <div>
            <h2>CampusFix</h2>
            <span>{isAdmin ? 'Admin Portal' : 'Student Portal'}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => {
                onSelectTab(item.id);
                onClose();
              }}
            >
              {item.label}
            </button>
          ))}
          {!isAdmin && (
            <button
              type="button"
              className="nav-item nav-item-primary"
              onClick={() => {
                onNewComplaint();
                onClose();
              }}
            >
              + New Complaint
            </button>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <strong>{user?.name}</strong>
            <span className="role-tag">{isAdmin ? 'Admin' : 'Student'}</span>
          </div>
          <button
            type="button"
            className="btn btn-small btn-danger logout-btn"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
