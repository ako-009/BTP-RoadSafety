import { useState } from 'react';
import axios from 'axios';
import { API } from '../App';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Upload = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    latitude: '',
    longitude: ''
  });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.location || !formData.latitude || !formData.longitude) {
      toast.error('Please fill all fields');
      return;
    }

    if (files.length === 0) {
      toast.error('Please select at least one file');
      return;
    }

    try {
      setUploading(true);
      
      // Create job
      const jobResponse = await axios.post(`${API}/jobs`, {
        name: formData.name,
        location: formData.location,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude)
      });
      
      const jobId = jobResponse.data.id;
      
      // Upload files
      const formDataUpload = new FormData();
      files.forEach(file => {
        formDataUpload.append('files', file);
      });
      
      await axios.post(`${API}/jobs/${jobId}/upload`, formDataUpload, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      toast.success('Audit created successfully!');
      navigate(`/jobs/${jobId}`);
    } catch (error) {
      console.error('Error creating audit:', error);
      toast.error('Failed to create audit');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-testid="upload-page">
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3" data-testid="upload-title">Create New Audit</h1>
        <p className="text-lg text-slate-600">Upload road images for safety analysis</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-6" data-testid="upload-form">
        {/* Audit Details */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Audit Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="name">
                Audit Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., NH-44 Safety Audit"
                data-testid="input-name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="location">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Mumbai-Pune Highway"
                data-testid="input-location"
              />
            </div>
          </div>
        </div>

        {/* Coordinates */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">GPS Coordinates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="latitude">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                id="latitude"
                name="latitude"
                value={formData.latitude}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., 19.0760"
                data-testid="input-latitude"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="longitude">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                id="longitude"
                name="longitude"
                value={formData.longitude}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., 72.8777"
                data-testid="input-longitude"
              />
            </div>
          </div>
        </div>

        {/* File Upload */}
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Upload Images</h3>
          <div
            className={`upload-zone ${dragActive ? 'border-blue-500 bg-blue-50' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
            data-testid="upload-zone"
          >
            <input
              type="file"
              id="file-input"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              data-testid="file-input"
            />
            <div className="text-center">
              <svg className="mx-auto h-16 w-16 text-slate-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-lg font-medium text-slate-700 mb-2">
                {files.length > 0 ? `${files.length} file(s) selected` : 'Drop images here or click to upload'}
              </p>
              <p className="text-sm text-slate-500">Supports JPG, PNG (Max 10MB per file)</p>
            </div>
          </div>
          
          {files.length > 0 && (
            <div className="mt-4 space-y-2" data-testid="file-list">
              <p className="text-sm font-medium text-slate-700">Selected Files:</p>
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">{file.name}</span>
                  <span className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={uploading}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="submit-button"
          >
            {uploading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="spinner"></div>
                Processing...
              </span>
            ) : (
              'Create Audit & Upload'
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="btn-secondary"
            data-testid="cancel-button"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Upload;