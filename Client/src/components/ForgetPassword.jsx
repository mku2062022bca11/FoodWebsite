// src/components/ForgotPassword.jsx
import React, { useState } from 'react';
import axios from 'axios';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      // send frontendBaseUrl so server can build link (optional)
      await axios.post(`${process.env.REACT_APP_API_BASE}/api/user/forgot-password`, {
        email,
        frontendBaseUrl: window.location.origin
      });
      setMsg('If that email exists, a reset link was sent.');
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h2>Forgot Password</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email</label><br/>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <button disabled={loading} type="submit">Send reset link</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
