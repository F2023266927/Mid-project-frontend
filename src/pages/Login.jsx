import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Developer'); // default role
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        // Register new user
        await API.post('/auth/register', { name, email, password, role });
        alert('User registered successfully! Please login.');
        setIsRegister(false);
        setName(''); setEmail(''); setPassword('');
      } else {
        // Login existing user
        const res = await API.post('/auth/login', { email, password });
          localStorage.setItem("token", res.data.token); 
        login(res.data.user, res.data.token);
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
<div className="d-flex justify-content-center align-items-center vh-100 bg-light">
  <div className="card p-4" style={{ width: '400px' }}>
    <h3 className="card-title text-center mb-3">{isRegister ? 'Register' : 'Login'}</h3>
    <form onSubmit={handleSubmit}>
      {isRegister && (
        <>
          <input className="form-control mb-2" type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <select className="form-control mb-2" value={role} onChange={e => setRole(e.target.value)}>
            <option value="Admin">Admin</option>
            <option value="Project Manager">Project Manager</option>
            <option value="Developer">Developer</option>
          </select>
        </>
      )}
      <input className="form-control mb-2" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input className="form-control mb-2" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button className="btn btn-primary w-100" type="submit">{isRegister ? 'Register' : 'Login'}</button>
    </form>
    <p className="text-center mt-2">
      {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
      <span className="text-primary" style={{ cursor: 'pointer' }} onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Login' : 'Register'}
      </span>
    </p>
  </div>
</div>
  )
}
