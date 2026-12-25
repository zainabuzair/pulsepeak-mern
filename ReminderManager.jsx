import React from 'react';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ReminderManager({ socket }) {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({
    type: 'workout',
    title: 'Evening Strength Session',
    timeHHMM: '18:00',
  });

  const load = async () => {
    try {
      const { data } = await api.get('/reminders');
      setReminders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load reminders:', err);
      setReminders([]);
    }
  };

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    load();
    if (!socket) return;

    const onDue = (r) => {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(`PulsePeak ${r.type.toUpperCase()} Reminder`, { body: r.title });
      }
      alert(`Reminder: ${r.title} (${r.timeHHMM})`);
    };

    socket.on('reminder:due', onDue);
    return () => socket.off('reminder:due', onDue);
  }, [socket]);

  const createReminder = async (e) => {
    e.preventDefault();
    await api.post('/reminders', { ...form, daysOfWeek: [0, 1, 2, 3, 4, 5, 6] });
    load();
  };

  return (
    <div className="card">
      <h3>Real-Life Reminders & Alerts</h3>
      <form onSubmit={createReminder} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="workout">Workout</option>
          <option value="meal">Meal Time</option>
          <option value="hydration">Hydration</option>
          <option value="goal">Goal Check</option>
        </select>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input type="time" value={form.timeHHMM} onChange={(e) => setForm({ ...form, timeHHMM: e.target.value })} required />
        <button className="btn" type="submit">Add Reminder</button>
      </form>
      <ul>
        {reminders.map((r) => (
          <li key={r._id}>
            {r.timeHHMM} — <strong>{r.title}</strong> ({r.type})
          </li>
        ))}
      </ul>
    </div>
  );
}