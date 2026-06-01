import { useState } from 'react';
import { request } from '../api';

function Login({ onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    try {
      const data = await request('/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      onAuth(data);
    } catch (error) {
      setMessage(error.error || 'Login failed.');
    }
  };

  return (
    <div className="auth-card">
      <h2>Log In</h2>
      {message && <div className="message error">{message}</div>}
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <button type="submit">Log In</button>
      </form>
      <p>
        Need an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}

export default Login;
