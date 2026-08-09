import React, { useEffect, useState } from 'react';

const CODESPACE_NAME = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim();
const API_URL = CODESPACE_NAME
  ? `https://${CODESPACE_NAME}-8000.app.github.dev/api/users`
  : 'http://localhost:8000/api/users';

function parsePayload(payload) {
  if (!payload || typeof payload !== 'object') return [];
  if (Array.isArray(payload.users)) return payload.users;
  if (Array.isArray(payload)) return payload;
  return [];
}

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }
        const payload = await response.json();
        setUsers(parsePayload(payload));
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <section>
      <h2>Users</h2>
      <p>Registered users and their roles.</p>
      {error ? (
        <p className="error-message">{error}</p>
      ) : loading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id ?? user.id ?? index}>
                  <td>{user.name ?? 'Unknown'}</td>
                  <td>{user.email ?? '-'}</td>
                  <td>{user.role ?? 'athlete'}</td>
                  <td>{new Date(user.joinedAt ?? user.createdAt ?? '').toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Users;
