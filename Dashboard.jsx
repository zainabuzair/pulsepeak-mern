import React from 'react';
import { useEffect, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import MediaShowcase from '../components/MediaShowcase';
import ReminderManager from '../components/ReminderManager';

export default function Dashboard() {
  const { token, socket, user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [progress, setProgress] = useState([]);
  const [workoutForm, setWorkoutForm] = useState({ title: '', category: 'strength', durationMinutes: 45 });
  const [mealForm, setMealForm] = useState({ mealType: 'lunch', foodItem: '', quantity: '1 serving', calories: 500, proteinGrams: 35 });

  const loadAll = async () => {
    const [w, m, p] = await Promise.all([
      api.get('/workouts'),
      api.get('/nutrition'),
      api.get('/progress'),
    ]);
    setWorkouts(w.data);
    setMeals(m.data);
    setProgress(p.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const addWorkout = async (e) => {
    e.preventDefault();
    await api.post('/workouts', workoutForm);
    setWorkoutForm({ title: '', category: 'strength', durationMinutes: 45 });
    loadAll();
  };

  const addMeal = async (e) => {
    e.preventDefault();
    await api.post('/nutrition', mealForm);
    setMealForm({ mealType: 'lunch', foodItem: '', quantity: '1 serving', calories: 500, proteinGrams: 35 });
    loadAll();
  };

  const totalCalories = meals.reduce((sum, item) => sum + (item.calories || 0), 0);

  return (
    <main className="container">
      <MediaShowcase />

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card"><strong>Workouts Logged</strong><div style={{ fontSize: 28 }}>{workouts.length}</div></div>
        <div className="card"><strong>Calories Logged</strong><div style={{ fontSize: 28 }}>{totalCalories} kcal</div></div>
        <div className="card">
          <strong>Exports</strong>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <a className="btn" href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/export/csv`}>CSV</a>
            <a className="btn" href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/export/pdf`}>PDF</a>
          </div>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <form className="card" onSubmit={addWorkout}>
          <h3>Log Workout</h3>
          <input placeholder="Title" value={workoutForm.title} onChange={(e) => setWorkoutForm({ ...workoutForm, title: e.target.value })} required />
          <select value={workoutForm.category} onChange={(e) => setWorkoutForm({ ...workoutForm, category: e.target.value })}>
            <option value="strength">Strength</option>
            <option value="cardio">Cardio</option>
            <option value="hiit">HIIT</option>
          </select>
          <button className="btn" type="submit">Save Workout</button>
        </form>

        <form className="card" onSubmit={addMeal}>
          <h3>Log Nutrition</h3>
          <input placeholder="Food item" value={mealForm.foodItem} onChange={(e) => setMealForm({ ...mealForm, foodItem: e.target.value })} required />
          <input type="number" placeholder="Calories" value={mealForm.calories} onChange={(e) => setMealForm({ ...mealForm, calories: Number(e.target.value) })} required />
          <button className="btn" type="submit">Save Meal</button>
        </form>

        <div className="card">
          <h3>Weight Progress</h3>
          <div style={{ width: '100%', height: 180 }}>
            <ResponsiveContainer>
              <LineChart data={progress}>
                <XAxis dataKey="personalRecordLift" hide />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#38bdf8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <ReminderManager token={token} socket={socket} />
    </main>
  );
}