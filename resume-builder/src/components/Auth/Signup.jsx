import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = () => {
    if(!name || !email || !password || !confirmPassword){
      alert("Fill all fields");
      return;
    }
    if(password !== confirmPassword){
      alert("Passwords do not match");
      return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    let emailExists = users.find(u => u.email === email);
    if(emailExists){
      alert("Email already exists");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert("Signup successful");
    navigate("/login");
  }

  return (
    <div className="container mt-5">
      <h2>Signup</h2>
      <input className="form-control my-2" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="form-control my-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="form-control my-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <input type="password" className="form-control my-2" placeholder="Confirm Password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} />
      <button className="btn btn-primary" onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

export default Signup;

