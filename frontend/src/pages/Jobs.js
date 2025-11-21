import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import { Link } from 'react-router-dom';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/jobs`);
      setJobs(response.data);
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.status === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen" data-testid="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" data-testid="jobs-page">
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3" data-testid="jobs-title">Road Safety Audits</h1>
            <p className="text-lg text-slate-600">Manage and view all audit reports</p>
          </div>
          <Link to="/upload" className="btn-primary" data-testid="create-audit-btn">
            + New Audit
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-6" data-testid="filter-tabs">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
            data-testid="filter-all"
          >
            All ({jobs.length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
            data-testid="filter-completed"
          >
            Completed
          </button>
          <button
            onClick={() => setFilter('processing')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'processing' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
            data-testid="filter-processing"
          >
            Processing
          </button>
          <button
            onClick={() => setFilter('created')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'created' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
            data-testid="filter-created"
          >
            Created
          </button>
        </div>
      </div>

      {/* Jobs Grid */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="jobs-grid">
          {filteredJobs.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="card p-6 hover:shadow-xl transition-all duration-300 animate-fadeIn"
              data-testid={`job-card-${job.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <span className={`badge ${job.status === 'completed' ? 'badge-success' : job.status === 'processing' ? 'badge-warning' : 'badge-info'}`}>
                  {job.status}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{job.name}</h3>
              <p className="text-slate-600 mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {job.location}
              </p>
              
              <div className="flex items-center justify-between text-sm text-slate-500 border-t border-slate-100 pt-4">
                <span>{job.filesCount} images</span>
                <span>{job.detectionCount} detections</span>
              </div>
              
              <div className="mt-4 text-xs text-slate-400">
                {new Date(job.uploadDate).toLocaleDateString('en-IN', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center" data-testid="empty-state">
          <svg className="mx-auto h-24 w-24 text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">No audits found</h3>
          <p className="text-slate-500 mb-6">Get started by creating your first road safety audit</p>
          <Link to="/upload" className="btn-primary inline-block" data-testid="empty-create-btn">
            Create New Audit
          </Link>
        </div>
      )}
    </div>
  );
};

export default Jobs;