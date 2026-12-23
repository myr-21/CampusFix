import React from 'react';

function StatsCards({ complaints }) {
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  const stats = [
    { label: 'Total Complaints', value: total, tone: 'total' },
    { label: 'Pending', value: pending, tone: 'pending' },
    { label: 'In Progress', value: inProgress, tone: 'progress' },
    { label: 'Resolved', value: resolved, tone: 'resolved' },
  ];

  return (
    <section className="stats-grid" aria-label="Complaint statistics">
      {stats.map((stat) => (
        <div key={stat.label} className={`stat-card stat-${stat.tone}`}>
          <span className="stat-label">{stat.label}</span>
          <strong className="stat-value">{stat.value}</strong>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;
