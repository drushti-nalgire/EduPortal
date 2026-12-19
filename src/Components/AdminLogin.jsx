import { useState } from 'react';

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleLogin(e) {
    e.preventDefault();

    if (username === 'demo' && password === 'EduPortal@123') {
      setMessage('');
      onLogin();
    } else {
      setMessage('Invalid username or password!');
    }
  }

  return (
    <section className="admin-login" id="admin-login">
      <div className="login-icon">🔐</div>

      <h2>Admin Login</h2>

      <p className="login-subtitle">
        Sign in to access your EduPortal administration dashboard.
      </p>

      <form onSubmit={handleLogin}>
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login to Dashboard</button>
      </form>

      {message && <p className="login-message">{message}</p>}
    </section>
  );
}

export default AdminLogin;