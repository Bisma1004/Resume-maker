// src/pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">
      <h1>Welcome to Resume Maker</h1>
      <p>Create, Edit, and Download your professional resumes easily!</p>
      
      <div className="mt-4">
        <button 
          className="btn btn-primary m-2" 
          onClick={() => navigate("/signup")}
        >
          Signup
        </button>
        
        <button 
          className="btn btn-success m-2" 
          onClick={() => navigate("/")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
