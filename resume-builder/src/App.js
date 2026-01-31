// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth Components
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

// Pages
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import AddResume from "./pages/AddResume";
import ViewResume from "./pages/ViewResume";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page as default */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Resume Operations */}
        <Route path="/add-resume" element={<AddResume />} />
        <Route path="/view-resume" element={<ViewResume />} />

        {/* 404 Page */}
        <Route
          path="*"
          element={<h2 className="text-center mt-5">Page Not Found</h2>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



