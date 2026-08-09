import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

const CODESPACE_NAME = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim();
const API_HOST = CODESPACE_NAME
  ? `https://${CODESPACE_NAME}-8000.app.github.dev`
  : 'http://localhost:8000';

function Home() {
  return (
    <section>
      <h2>Welcome to OctoFit Tracker</h2>
      <p>Use the navigation links above to view users, teams, activities, leaderboard, and workouts.</p>
      <p className="note">
        API host: <code>{API_HOST}</code>
      </p>
    </section>
  );
}

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>OctoFit Tracker</h1>
        <p>Modern fitness tracking with React, Vite, and MongoDB.</p>
        <p className={`env-message ${CODESPACE_NAME ? 'info' : 'warning'}`}>
          {CODESPACE_NAME
            ? `Using Codespace API host ${API_HOST}`
            : 'VITE_CODESPACE_NAME is not set. Using local fallback http://localhost:8000 instead.'}
        </p>
      </header>
      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Home
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Users
        </NavLink>
        <NavLink to="/teams" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Teams
        </NavLink>
        <NavLink to="/activities" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Activities
        </NavLink>
        <NavLink to="/leaderboard" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Leaderboard
        </NavLink>
        <NavLink to="/workouts" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Workouts
        </NavLink>
      </nav>
      <main className="page-card">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
