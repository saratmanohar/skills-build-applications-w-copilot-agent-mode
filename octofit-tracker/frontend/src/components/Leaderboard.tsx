import React, { useEffect, useState } from 'react';

const CODESPACE_NAME = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim();
const API_HOST = CODESPACE_NAME
  ? `https://${CODESPACE_NAME}-8000.app.github.dev`
  : 'http://localhost:8000';

function parsePayload(payload: unknown) {
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as Record<string, unknown>;
  if (Array.isArray(obj.leaderboard)) return obj.leaderboard;
  if (Array.isArray(payload as unknown[])) return payload as unknown[];
  return [];
}

function Leaderboard() {
  const [entries, setEntries] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_HOST}/api/leaderboard`);
        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }
        const payload = await response.json();
        setEntries(parsePayload(payload));
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }

    fetchLeaderboard();
  }, []);

  return (
    <section>
      <h2>Leaderboard</h2>
      <p>Top performers and current rankings.</p>
      {error ? (
        <p className="error-message">{error}</p>
      ) : loading ? (
        <p>Loading leaderboard...</p>
      ) : entries.length === 0 ? (
        <p>No leaderboard entries available.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>User</th>
                <th>Points</th>
                <th>Total Workouts</th>
                <th>Monthly Points</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry._id ?? entry.id ?? index}>
                  <td>{entry.rank ?? index + 1}</td>
                  <td>{entry.user?.name ?? 'Unknown'}</td>
                  <td>{entry.points ?? 0}</td>
                  <td>{entry.totalWorkouts ?? 0}</td>
                  <td>{entry.monthlyPoints ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Leaderboard;
