import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Link } from 'react-router-dom';

// Fix leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, jobsRes, detectionsRes] = await Promise.all([
        axios.get(`${API}/stats`),
        axios.get(`${API}/jobs`),
        axios.get(`${API}/detections`)
      ]);
      
      setStats(statsRes.data);
      setJobs(jobsRes.data);
      setDetections(detectionsRes.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen" data-testid="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  const chartData = stats?.detectionTypes?.map(dt => ({
    name: dt._id,
    count: dt.count
  })) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" data-testid="dashboard-page">
      {/* Header */}
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3" data-testid="dashboard-title">Dashboard</h1>
        <p className="text-lg text-slate-600">Road Safety Audit Analytics & Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-testid="stats-grid">
        <div className="stat-card" data-testid="stat-jobs">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Audits</p>
              <p className="text-4xl font-bold text-slate-800">{stats?.totalJobs || 0}</p>
            </div>
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card" data-testid="stat-detections">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Detections</p>
              <p className="text-4xl font-bold text-slate-800">{stats?.totalDetections || 0}</p>
            </div>
            <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card" data-testid="stat-reports">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">Reports Generated</p>
              <p className="text-4xl font-bold text-slate-800">{stats?.totalReports || 0}</p>
            </div>
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Detection Types Chart */}
        <div className="card p-6" data-testid="detection-chart">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Types</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <p>No detection data available</p>
            </div>
          )}
        </div>

        {/* Detection Distribution */}
        <div className="card p-6" data-testid="detection-pie-chart">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Distribution</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-slate-400">
              <p>No detection data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Map Section */}
      <div className="card p-6 mb-8" data-testid="dashboard-map">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Map</h3>
        <div className="h-96">
          <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {detections.map((detection) => (
              <CircleMarker
                key={detection.id}
                center={[detection.coordinates.coordinates[1], detection.coordinates.coordinates[0]]}
                radius={8}
                fillColor={detection.severity === 'High' ? '#ef4444' : detection.severity === 'Medium' ? '#f59e0b' : '#10b981'}
                color="#fff"
                weight={2}
                opacity={1}
                fillOpacity={0.7}
              >
                <Popup>
                  <div className="p-2">
                    <p className="font-semibold text-slate-800">{detection.detectionType}</p>
                    <p className="text-sm text-slate-600">Severity: {detection.severity}</p>
                    <p className="text-sm text-slate-600">Confidence: {(detection.confidence * 100).toFixed(0)}%</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Recent Jobs */}
      <div className="card p-6" data-testid="recent-jobs">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-slate-800">Recent Audits</h3>
          <Link to="/jobs" className="text-blue-600 hover:text-blue-700 font-medium" data-testid="view-all-jobs">
            View All →
          </Link>
        </div>
        <div className="space-y-3">
          {jobs.slice(0, 5).map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              data-testid={`job-item-${job.id}`}
            >
              <div>
                <p className="font-semibold text-slate-800">{job.name}</p>
                <p className="text-sm text-slate-500">{job.location}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600">{job.detectionCount} detections</span>
                <span className={`badge ${job.status === 'completed' ? 'badge-success' : job.status === 'processing' ? 'badge-warning' : 'badge-info'}`}>
                  {job.status}
                </span>
              </div>
            </Link>
          ))}
          {jobs.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <p>No audits yet. <Link to="/upload" className="text-blue-600 hover:underline">Create your first audit</Link></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;