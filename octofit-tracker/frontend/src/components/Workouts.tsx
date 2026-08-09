import React, { useEffect, useState } from 'react';

const CODESPACE_NAME = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim();
const API_HOST = CODESPACE_NAME
  ? `https://${CODESPACE_NAME}-8000.app.github.dev`
  : 'http://localhost:8000';

function parsePayload(payload: unknown) {
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as Record<string, unknown>;
  if (Array.isArray(obj.workouts)) return obj.workouts;
  if (Array.isArray(payload as unknown[])) return payload as unknown[];
  return [];
}

function Workouts() {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWorkouts() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_HOST}/api/workouts`);
        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }
        const payload = await response.json();
        setWorkouts(parsePayload(payload));
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }

    fetchWorkouts();
  }, []);

  return (
    <section>
      <h2>Workouts</h2>
      <p>Workout programs and difficulty levels.</p>
      {error ? (
        <p className="error-message">{error}</p>
      ) : loading ? (
        <p>Loading workouts...</p>
      ) : workouts.length === 0 ? (
        <p>No workouts found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Difficulty</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {workouts.map((workout, index) => (
                <tr key={workout._id ?? workout.id ?? index}>
                  <td>{workout.title ?? 'Untitled'}</td>
                  <td>{workout.category ?? '-'}</td>
                  <td>{workout.difficulty ?? '-'}</td>
                  <td>{workout.durationMinutes ?? workout.duration ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Workouts;
