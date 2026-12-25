import React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPanel({ token, socket }) {
  const [data, setData] = useState({ metrics: {}, users: [], tickets: [] });

  const fetchOverview = async () => {
    const res = await axios.get('/api/admin/overview', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setData(res.data);
  };

  useEffect(() => {
    fetchOverview();
    if (!socket) return;
    const refresh = () => fetchOverview();
    socket.on('admin:user_registered', refresh);
    socket.on('admin:activity_logged', refresh);
    return () => {
      socket.off('admin:user_registered', refresh);
      socket.off('admin:activity_logged', refresh);
    };
  }, [socket]);

  return (
    <section className="container">
      <h2>Live Admin Control Panel</h2>
      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card"><strong>Signed-Up Users</strong><div style={{ fontSize: 28 }}>{data.metrics.totalUsers ?? 0}</div></div>
        <div className="card"><strong>Total Workouts</strong><div style={{ fontSize: 28 }}>{data.metrics.workoutCount ?? 0}</div></div>
        <div className="card"><strong>Meal Logs</strong><div style={{ fontSize: 28 }}>{data.metrics.nutritionCount ?? 0}</div></div>
      </div>

      <div className="card">
        <h3>User Reports (Real-Time)</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr><th>User</th><th>Email</th><th>Workouts</th><th>Meals</th><th>Latest Weight</th></tr>
          </thead>
          <tbody>
            {data.users.map((u) => (
              <tr key={u._id}>
                <td>{u.name} (@{u.username})</td>
                <td>{u.email}</td>
                <td>{u.stats?.workouts ?? 0}</td>
                <td>{u.stats?.meals ?? 0}</td>
                <td>{u.stats?.latestWeight ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}