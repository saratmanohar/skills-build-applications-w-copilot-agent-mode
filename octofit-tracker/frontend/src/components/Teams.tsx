import React, { useEffect, useState } from 'react';

const CODESPACE_NAME = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim();
const API_HOST = CODESPACE_NAME
  ? `https://${CODESPACE_NAME}-8000.app.github.dev`
  : 'http://localhost:8000';

function parsePayload(payload: unknown) {
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as Record<string, unknown>;
  if (Array.isArray(obj.teams)) return obj.teams;
  if (Array.isArray(payload as unknown[])) return payload as unknown[];
  return [];
}

function Teams() {
  const [teams, setTeams] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTeams() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_HOST}/api/teams`);
        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }
        const payload = await response.json();
        setTeams(parsePayload(payload));
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }

    fetchTeams();
  }, []);

  return (
    <section>
      <h2>Teams</h2>
      <p>Teams with members and descriptions.</p>
      {error ? (
        <p className="error-message">{error}</p>
      ) : loading ? (
        <p>Loading teams...</p>
      ) : teams.length === 0 ? (
        <p>No teams found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Members</th>
              </tr>
            </thead>
            <tbody>
              {teams.map((team, index) => (
                <tr key={team._id ?? team.id ?? index}>
                  <td>{team.name ?? 'Unnamed Team'}</td>
                  <td>{team.description ?? '-'}</td>
                  <td>{Array.isArray(team.members) ? team.members.map((member: any) => member.name ?? member.email).join(', ') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Teams;
