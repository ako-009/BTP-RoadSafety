import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { toast } from 'sonner';

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [detections, setDetections] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadJobDetails();
  }, [jobId]);

  const loadJobDetails = async () => {
    try {
      setLoading(true);
      const [jobRes, detectionsRes, reportsRes] = await Promise.all([
        axios.get(`${API}/jobs/${jobId}`),
        axios.get(`${API}/detections/job/${jobId}`),
        axios.get(`${API}/reports/job/${jobId}`)
      ]);
      
      setJob(jobRes.data);
      setDetections(detectionsRes.data);
      setReports(reportsRes.data);
    } catch (error) {
      console.error('Error loading job details:', error);
      toast.error('Failed to load audit details');
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async () => {
    try {
      setGenerating(true);
      await axios.post(`${API}/reports/generate/${jobId}`);
      toast.success('Report generated successfully!');
      await loadJobDetails();
    } catch (error) {
      console.error('Error generating report:', error);
      toast.error('Failed to generate report');
    } finally {
      setGenerating(false);
    }
  };

  const downloadReport = async (reportId, format) => {
    try {
      const response = await axios.get(`${API}/reports/download/${reportId}/${format}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `road_safety_report_${reportId}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success(`${format.toUpperCase()} report downloaded!`);
    } catch (error) {
      console.error('Error downloading report:', error);
      toast.error('Failed to download report');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen" data-testid="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="card p-12 text-center">
          <h3 className="text-xl font-semibold text-slate-700 mb-4">Audit not found</h3>
          <button onClick={() => navigate('/jobs')} className="btn-primary">
            Back to Audits
          </button>
        </div>
      </div>
    );
  }

  const severityCounts = {
    High: detections.filter(d => d.severity === 'High').length,
    Medium: detections.filter(d => d.severity === 'Medium').length,
    Low: detections.filter(d => d.severity === 'Low').length
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" data-testid="job-details-page">
      {/* Header */}
      <div className="mb-8 animate-fadeIn">
        <button 
          onClick={() => navigate('/jobs')} 
          className="text-slate-600 hover:text-slate-800 mb-4 flex items-center gap-2"
          data-testid="back-button"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Audits
        </button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3" data-testid="job-name">{job.name}</h1>
            <p className="text-lg text-slate-600 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {job.location}
            </p>
          </div>
          <span className={`badge text-base ${job.status === 'completed' ? 'badge-success' : job.status === 'processing' ? 'badge-warning' : 'badge-info'}`}>
            {job.status}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" data-testid="stats-cards">
        <div className="stat-card">
          <p className="text-sm text-slate-500 font-medium mb-1">Total Detections</p>
          <p className="text-3xl font-bold text-slate-800">{detections.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-red-600 font-medium mb-1">High Severity</p>
          <p className="text-3xl font-bold text-red-600">{severityCounts.High}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-orange-600 font-medium mb-1">Medium Severity</p>
          <p className="text-3xl font-bold text-orange-600">{severityCounts.Medium}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-green-600 font-medium mb-1">Low Severity</p>
          <p className="text-3xl font-bold text-green-600">{severityCounts.Low}</p>
        </div>
      </div>

      {/* Map */}
      <div className="card p-6 mb-8" data-testid="detection-map">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Locations</h3>
        <div className="h-96 rounded-xl overflow-hidden">
          <MapContainer 
            center={[job.coordinates.coordinates[1], job.coordinates.coordinates[0]]} 
            zoom={13} 
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {detections.map((detection) => (
              <CircleMarker
                key={detection.id}
                center={[detection.coordinates.coordinates[1], detection.coordinates.coordinates[0]]}
                radius={10}
                fillColor={detection.severity === 'High' ? '#ef4444' : detection.severity === 'Medium' ? '#f59e0b' : '#10b981'}
                color="#fff"
                weight={2}
                opacity={1}
                fillOpacity={0.8}
              >
                <Popup>
                  <div className="p-3">
                    <p className="font-semibold text-slate-800 mb-2">{detection.detectionType}</p>
                    <div className="space-y-1 text-sm">
                      <p className="text-slate-600">Severity: <span className="font-medium">{detection.severity}</span></p>
                      <p className="text-slate-600">Confidence: <span className="font-medium">{(detection.confidence * 100).toFixed(0)}%</span></p>
                      <p className="text-slate-400 text-xs mt-2">{new Date(detection.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Detections List */}
      <div className="card p-6 mb-8" data-testid="detections-list">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Details</h3>
        <div className="space-y-3">
          {detections.map((detection) => (
            <div key={detection.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg" data-testid={`detection-${detection.id}`}>
              <div className="flex-1">
                <p className="font-semibold text-slate-800">{detection.detectionType}</p>
                <p className="text-sm text-slate-500">Confidence: {(detection.confidence * 100).toFixed(0)}%</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`detection-badge severity-${detection.severity.toLowerCase()}`}>
                  {detection.severity}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(detection.timestamp).toLocaleString('en-IN', { 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reports Section */}
      <div className="card p-6" data-testid="reports-section">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-slate-800">IRC:SP:88 Reports</h3>
          <button
            onClick={generateReport}
            disabled={generating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="generate-report-btn"
          >
            {generating ? (
              <span className="flex items-center gap-2">
                <div className="spinner"></div>
                Generating...
              </span>
            ) : (
              'Generate Report'
            )}
          </button>
        </div>
        
        {reports.length > 0 ? (
          <div className="space-y-3">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg" data-testid={`report-${report.id}`}>
                <div>
                  <p className="font-semibold text-slate-800">Safety Audit Report</p>
                  <p className="text-sm text-slate-500">
                    Generated on {new Date(report.generatedAt).toLocaleString('en-IN', { 
                      year: 'numeric',
                      month: 'long', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => downloadReport(report.id, 'pdf')}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                    data-testid={`download-pdf-${report.id}`}
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => downloadReport(report.id, 'csv')}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    data-testid={`download-csv-${report.id}`}
                  >
                    Download CSV
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400">
            <p>No reports generated yet. Click "Generate Report" to create IRC:SP:88 compliance report.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;