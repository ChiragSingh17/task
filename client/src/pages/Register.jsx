import { useState } from 'react';
import { request } from '../api';

function Register({ onAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [adminCode, setAdminCode] = useState('');
  const [message, setMessage] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    try {
      const data = await request('/auth/register', {
        method: 'POST',
        body: { name, email, password, role, adminCode },
      });
      onAuth(data);
    } catch (error) {
      setMessage(error.error || 'Registration failed.');
    }
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      {message && <div className="message error">{message}</div>}
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        {role === 'admin' && (
          <label>
            Admin code
            <input type="text" value={adminCode} onChange={(e) => setAdminCode(e.target.value)} />
          </label>
        )}
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}

export default Register;
