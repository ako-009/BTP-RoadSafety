import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const Landing = () => {
  const sampleDetections = [
    { id: 1, lat: 19.0760, lng: 72.8777, severity: 'High' },
    { id: 2, lat: 19.0820, lng: 72.8850, severity: 'Medium' },
    { id: 3, lat: 19.0700, lng: 72.8700, severity: 'Low' },
  ];

  return (
    <div className="landing-page" data-testid="landing-page">
      {/* Hero Section */}
      <section className="hero-section" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center animate-fadeIn">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              The AI-Powered Platform for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mt-2">
                Road Safety Audits & Compliance
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              Autonomous AI agents transforming how road infrastructure is monitored, audited, and maintained with IRC:SP:88 compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/upload" className="btn-primary text-lg px-8 py-4" data-testid="hero-cta">
                Start Free Audit
              </Link>
              <Link to="/dashboard" className="btn-secondary text-lg px-8 py-4" data-testid="hero-dashboard">
                View Dashboard
              </Link>
            </div>
          </div>
          
          {/* Demo Visual */}
          <div className="mt-16 animate-slideIn">
            <div className="card p-4">
              <div className="h-96 rounded-lg overflow-hidden">
                <MapContainer center={[19.0760, 72.8777]} zoom={12} style={{ height: '100%', width: '100%' }}>
                  <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {sampleDetections.map((det) => (
                    <CircleMarker
                      key={det.id}
                      center={[det.lat, det.lng]}
                      radius={12}
                      fillColor={det.severity === 'High' ? '#ef4444' : det.severity === 'Medium' ? '#f59e0b' : '#10b981'}
                      color="#fff"
                      weight={3}
                      opacity={1}
                      fillOpacity={0.8}
                    />
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 bg-slate-50" data-testid="problems-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 text-center">Say Goodbye to</h2>
          <p className="text-xl text-slate-600 mb-16 text-center max-w-3xl mx-auto">
            Traditional road safety challenges that cost time, money, and lives
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="problem-card" data-testid="problem-manual">
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Manual Road Surveys</h3>
              <p className="text-slate-600">End the era of laborious, error-prone road surveys. Embrace precision with automated technology.</p>
            </div>

            <div className="problem-card" data-testid="problem-data">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Insufficient Data Insights</h3>
              <p className="text-slate-600">Bid farewell to guesswork. Harness comprehensive data insights for informed decision-making.</p>
            </div>

            <div className="problem-card" data-testid="problem-maintenance">
              <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Delayed Maintenance</h3>
              <p className="text-slate-600">No more costly delays. Ensure timely maintenance to prolong road lifespan and reduce repair costs.</p>
            </div>

            <div className="problem-card" data-testid="problem-safety">
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Road Safety Risks</h3>
              <p className="text-slate-600">Say goodbye to compromised safety and economic setbacks. Implement cutting-edge solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20" data-testid="how-it-works">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 text-center">Simplify Road Management with RoadAudit Pro</h2>
          <p className="text-xl text-slate-600 mb-16 text-center max-w-3xl mx-auto">
            Experience streamlined road audit processes through our comprehensive platform
          </p>
          
          <div className="space-y-24">
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Upload Road Data to the System</h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Effortlessly collect and upload road data from smartphones, dashcams, or manual surveys. Add GPS coordinates to map road assets accurately and efficiently.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <div className="card p-8 bg-gradient-to-br from-blue-50 to-cyan-50">
                  <svg className="w-full h-48 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="card p-8 bg-gradient-to-br from-purple-50 to-pink-50">
                  <svg className="w-full h-48 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
                  <span className="text-2xl font-bold text-purple-600">2</span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Let AI Do the Job</h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Automate detection with AI to identify road defects, missing signs, damaged infrastructure, and safety hazards instantly with high confidence scores.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
                  <span className="text-2xl font-bold text-green-600">3</span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Visualize on Interactive Maps</h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Utilize interactive map visualization with severity-based color coding to interpret road conditions spatially, facilitating strategic planning.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <div className="card p-4">
                  <div className="h-64 rounded-lg overflow-hidden">
                    <MapContainer center={[19.0760, 72.8777]} zoom={12} style={{ height: '100%', width: '100%' }}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      {sampleDetections.map((det) => (
                        <CircleMarker
                          key={det.id}
                          center={[det.lat, det.lng]}
                          radius={10}
                          fillColor={det.severity === 'High' ? '#ef4444' : det.severity === 'Medium' ? '#f59e0b' : '#10b981'}
                          color="#fff"
                          weight={2}
                          fillOpacity={0.8}
                        />
                      ))}
                    </MapContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="card p-8 bg-gradient-to-br from-orange-50 to-amber-50">
                  <svg className="w-full h-48 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-xl mb-4">
                  <span className="text-2xl font-bold text-orange-600">4</span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Generate IRC:SP:88 Compliance Reports</h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Access comprehensive PDF and CSV reports following IRC:SP:88 Table 7.5 standards with detailed checklists, recommendations, and priority levels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-slate-50" data-testid="solutions-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 text-center">Comprehensive Road Safety Solutions</h2>
          <p className="text-xl text-slate-600 mb-16 text-center max-w-3xl mx-auto">
            Advanced AI-powered solutions for complete road infrastructure management
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="solution-card" data-testid="solution-safety-audit">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Road Safety Audit</h3>
              <p className="text-slate-600 mb-4">Conduct comprehensive safety assessments to identify risks and enhance road user safety with IRC:SP:88 compliance.</p>
              <Link to="/upload" className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2">
                Start Audit
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="solution-card" data-testid="solution-detection">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Automated Defect Detection</h3>
              <p className="text-slate-600 mb-4">AI-powered detection of potholes, cracks, damaged signs, and road infrastructure issues with real-time analysis.</p>
              <Link to="/dashboard" className="text-purple-600 hover:text-purple-700 font-medium inline-flex items-center gap-2">
                View Detections
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="solution-card" data-testid="solution-mapping">
              <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-teal-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Geospatial Mapping</h3>
              <p className="text-slate-600 mb-4">Interactive maps with location-based detection visualization and severity color-coding for strategic planning.</p>
              <Link to="/dashboard" className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-2">
                Explore Maps
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="solution-card" data-testid="solution-reports">
              <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">IRC Compliance Reports</h3>
              <p className="text-slate-600 mb-4">Generate detailed PDF and CSV reports following IRC:SP:88 standards with checklists and recommendations.</p>
              <Link to="/jobs" className="text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-2">
                View Reports
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="solution-card" data-testid="solution-analytics">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Analytics Dashboard</h3>
              <p className="text-slate-600 mb-4">Access comprehensive analytics with charts, statistics, and insights for informed decision-making.</p>
              <Link to="/dashboard" className="text-indigo-600 hover:text-indigo-700 font-medium inline-flex items-center gap-2">
                View Dashboard
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="solution-card" data-testid="solution-management">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-yellow-500 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">Audit Management</h3>
              <p className="text-slate-600 mb-4">Track and manage multiple road audits, monitor progress, and organize all safety inspection activities.</p>
              <Link to="/jobs" className="text-amber-600 hover:text-amber-700 font-medium inline-flex items-center gap-2">
                Manage Audits
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-500" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Transform Road Safety?</h2>
          <p className="text-xl text-blue-50 mb-10">
            Start your first audit today and experience the power of AI-driven road safety analysis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105" data-testid="cta-start">
              Start Free Audit
            </Link>
            <Link to="/dashboard" className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors" data-testid="cta-dashboard">
              View Demo Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-xl font-semibold text-white">RoadAudit Pro</span>
              </div>
              <p className="text-slate-400">AI-powered road safety audits and IRC:SP:88 compliance platform.</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2">
                <li><Link to="/upload" className="hover:text-white transition-colors">Road Safety Audit</Link></li>
                <li><Link to="/dashboard" className="hover:text-white transition-colors">Defect Detection</Link></li>
                <li><Link to="/jobs" className="hover:text-white transition-colors">Report Generation</Link></li>
                <li><Link to="/dashboard" className="hover:text-white transition-colors">Analytics</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link to="/upload" className="hover:text-white transition-colors">Upload</Link></li>
                <li><Link to="/jobs" className="hover:text-white transition-colors">Manage Audits</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Compliance</h4>
              <ul className="space-y-2">
                <li className="text-slate-400">IRC:SP:88 Standards</li>
                <li className="text-slate-400">Table 7.5 Checklist</li>
                <li className="text-slate-400">Safety Audit Reports</li>
                <li className="text-slate-400">PDF & CSV Export</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2025 RoadAudit Pro. Powered by Emergent AI Technology.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;