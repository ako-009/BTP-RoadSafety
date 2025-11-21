import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import axios from "axios";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Navigation = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <nav className={`${isLanding ? 'bg-transparent absolute top-0 left-0 right-0 z-50' : 'bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50'}`} data-testid="main-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3" data-testid="nav-logo">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className={`text-xl font-semibold ${isLanding ? 'text-slate-900' : 'text-slate-800'}`}>RoadAudit Pro</span>
          </Link>
          <div className="flex space-x-6">
            <Link to="/dashboard" className={`nav-link ${isLanding ? 'text-slate-700 hover:text-blue-600' : ''}`} data-testid="nav-dashboard">Dashboard</Link>
            <Link to="/upload" className={`nav-link ${isLanding ? 'text-slate-700 hover:text-blue-600' : ''}`} data-testid="nav-upload">Upload</Link>
            <Link to="/jobs" className={`nav-link ${isLanding ? 'text-slate-700 hover:text-blue-600' : ''}`} data-testid="nav-jobs">Audits</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
          <Navigation />
          
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:jobId" element={<JobDetails />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
export { API };