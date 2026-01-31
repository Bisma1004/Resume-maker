import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate("/login");
  }

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      <button className="btn btn-success my-2" onClick={()=>navigate("/add-resume")}>Create Resume</button>
      <button className="btn btn-info my-2" onClick={()=>navigate("/view-resume")}>View My Resumes</button>
      <button className="btn btn-danger my-2" onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
