import React, { useState, useEffect } from 'react';
import { 
  X, CheckCircle, ShieldCheck, 
  RefreshCw, ArrowRight, Download, Search, Clock
} from 'lucide-react';

export function ProjectModal({ project, onClose, showToast }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="badge badge-primary">{project.categoryLabel}</span>
            <h3 className="modal-title">{project.title}</h3>
            <p className="modal-subtitle">
              {project.period} • {project.client || 'Bharat Sanchar Nigam Limited (BSNL)'}
              {project.techStack && ` | ${project.techStack}`}
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Project Details */}
          <div className="project-modal-overview">
            <p className="modal-description">{project.description}</p>
            
            <div className="modal-section-title">Key Architectural Deliverables:</div>
            <ul className="modal-deliverables-list">
              {project.deliverables.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle size={16} className="text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="tags-container mb-4">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="tag">{tag}</span>
              ))}
            </div>

            {project.modulesSummary && (
              <div className="alert-box mb-4" style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                <div>
                  <strong className="text-accent">{project.modulesSummaryLabel || 'Implemented Modules:'} </strong>
                  <span>{project.modulesSummary}</span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Live Simulator Area */}
          <div className="interactive-demo-card">
            <div className="demo-header">
              <div className="demo-live-badge">
                <span className="live-dot"></span>
                <span>INTERACTIVE LIVE SIMULATION</span>
              </div>
              <span className="demo-hint">Experience the frontend feature built by Narasimha</span>
            </div>

            <div className="demo-content">
              {project.demoType === 'cymn-search' && <CYMNDemo showToast={showToast} />}
              {project.demoType === 'ota-simulator' && <OTASimulator showToast={showToast} />}
              {project.demoType === 'cvps-workflow' && <CVPSWorkflowDemo showToast={showToast} />}
              {project.demoType === 'scm-batch' && <SCMBatchDemo showToast={showToast} />}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}

/* 1. BSNL CYMN INTERACTIVE DEMO */
function CYMNDemo({ showToast }) {
  const [circle, setCircle] = useState('Andhra Pradesh');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('99');
  const [matchType, setMatchType] = useState('contains');
  const [reservedNumber, setReservedNumber] = useState(null);

  // Mock numbers pool
  const baseNumbers = [
    { num: '9440199222', type: 'Premium', tier: 'Gold', fee: '₹2,500' },
    { num: '9440188991', type: 'Non-Premium', tier: 'Standard', fee: 'Free' },
    { num: '9440994400', type: 'Premium', tier: 'Platinum', fee: '₹5,000' },
    { num: '9440332299', type: 'Premium', tier: 'Silver', fee: '₹1,000' },
    { num: '9441299845', type: 'Non-Premium', tier: 'Standard', fee: 'Free' },
    { num: '9490199765', type: 'Non-Premium', tier: 'Standard', fee: 'Free' },
    { num: '9490998877', type: 'Premium', tier: 'Diamond', fee: '₹7,500' },
    { num: '9440123456', type: 'Premium', tier: 'Gold', fee: '₹2,500' }
  ];

  // Calculate sum of digits
  const getDigitSum = (phone) => {
    let sum = phone.split('').reduce((acc, digit) => acc + parseInt(digit || '0', 10), 0);
    while (sum > 9) {
      sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
    }
    return sum;
  };

  const filteredNumbers = baseNumbers.filter(item => {
    if (filterType !== 'all' && item.type.toLowerCase() !== filterType.toLowerCase()) {
      return false;
    }
    if (!searchTerm) return true;
    if (matchType === 'contains') return item.num.includes(searchTerm);
    if (matchType === 'startsWith') return item.num.startsWith(searchTerm);
    if (matchType === 'endsWith') return item.num.endsWith(searchTerm);
    return true;
  });

  const handleReserve = (item) => {
    setReservedNumber(item.num);
    showToast(`Number ${item.num} locked for 72 hours! Reservation OTP dispatched.`);
  };

  return (
    <div className="cymn-demo">
      <div className="demo-controls-grid">
        <div className="form-group">
          <label className="form-label">Telecom Circle</label>
          <select value={circle} onChange={(e) => setCircle(e.target.value)} className="form-select">
            <option value="Andhra Pradesh">Andhra Pradesh (AP)</option>
            <option value="Telangana">Telangana (TS)</option>
            <option value="Karnataka">Karnataka (KA)</option>
            <option value="Tamil Nadu">Tamil Nadu (TN)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Match Operator</label>
          <select value={matchType} onChange={(e) => setMatchType(e.target.value)} className="form-select">
            <option value="contains">Contains Digits</option>
            <option value="startsWith">Starts With</option>
            <option value="endsWith">Ends With</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Search Digits / Lucky No.</label>
          <div className="input-with-icon">
            <input 
              type="text" 
              value={searchTerm} 
              maxLength={6}
              onChange={(e) => setSearchTerm(e.target.value.replace(/\D/g, ''))} 
              placeholder="e.g. 99, 777" 
              className="form-input"
            />
            <Search size={16} className="input-icon" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Tier Category</label>
          <div className="radio-pills">
            <button 
              type="button" 
              className={`pill-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              All
            </button>
            <button 
              type="button" 
              className={`pill-btn ${filterType === 'premium' ? 'active' : ''}`}
              onClick={() => setFilterType('premium')}
            >
              Premium
            </button>
            <button 
              type="button" 
              className={`pill-btn ${filterType === 'non-premium' ? 'active' : ''}`}
              onClick={() => setFilterType('non-premium')}
            >
              Regular
            </button>
          </div>
        </div>
      </div>

      {reservedNumber && (
        <div className="alert-box alert-success mb-3">
          <Clock size={16} />
          <div>
            <strong>72-Hour Reservation Locked:</strong> {reservedNumber} is reserved under Franchise ID #HYD-5184. Please verify with customer OTP.
          </div>
        </div>
      )}

      <div className="table-responsive">
        <table className="demo-table">
          <thead>
            <tr>
              <th>Mobile Number</th>
              <th>Circle</th>
              <th>Digit Sum</th>
              <th>Category</th>
              <th>Charge</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredNumbers.length > 0 ? (
              filteredNumbers.map((item, idx) => (
                <tr key={idx}>
                  <td className="font-mono text-bold text-accent">{item.num}</td>
                  <td>{circle}</td>
                  <td>
                    <span className="digit-sum-badge">Sum: {getDigitSum(item.num)}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${item.type === 'Premium' ? 'status-premium' : 'status-regular'}`}>
                      {item.tier}
                    </span>
                  </td>
                  <td>{item.fee}</td>
                  <td>
                    <button 
                      onClick={() => handleReserve(item)}
                      disabled={reservedNumber === item.num}
                      className="btn btn-sm btn-outline"
                    >
                      {reservedNumber === item.num ? 'Reserved' : 'Reserve (72h)'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-4 text-muted">
                  No mobile numbers found matching criteria "{searchTerm}". Try clearing search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 2. BSNL OTA PLATFORM SIMULATOR */
function OTASimulator({ showToast }) {
  const [hrmsId, setHrmsId] = useState('HRMS9042');
  const isOtpSent = true;
  const [otp, setOtp] = useState('4829');
  const [timer, setTimer] = useState(168); // 2 mins 48 secs
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [pushStatus, setPushStatus] = useState(null);

  useEffect(() => {
    if (!isOtpSent || isLoggedIn) return;
    const interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOtpSent, isLoggedIn]);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (otp.length < 4) {
      showToast('Please enter the 4-digit OTP');
      return;
    }
    setIsLoggedIn(true);
    showToast('Secure HRMS Authentication Successful! Session Token granted.');
  };

  const handleTriggerOTA = () => {
    setPushStatus('pushing');
    setTimeout(() => {
      setPushStatus('success');
      showToast('OTA Push batch dispatched across 12,450 USIMs successfully!');
    }, 1500);
  };

  if (!isLoggedIn) {
    return (
      <div className="ota-auth-demo">
        <div className="auth-box">
          <div className="auth-header">
            <ShieldCheck className="text-accent mb-2" size={32} />
            <h4>BSNL Secure OTA Staff Portal</h4>
            <p className="text-muted text-sm">Two-Factor HRMS & Dynamic OTP Verification</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label className="form-label">Employee HRMS ID / Official Email</label>
              <input 
                type="text" 
                value={hrmsId} 
                onChange={(e) => setHrmsId(e.target.value)} 
                className="form-input" 
                required 
              />
            </div>

            <div className="form-group">
              <div className="label-with-meta">
                <label className="form-label">Verification OTP</label>
                <span className="otp-timer">
                  <Clock size={12} /> {timer > 0 ? `Expires in ${formatTimer(timer)}` : 'Expired'}
                </span>
              </div>
              <input 
                type="text" 
                maxLength={4} 
                value={otp} 
                onChange={(e) => setOtp(e.target.value)} 
                className="form-input font-mono" 
                placeholder="4-digit OTP" 
              />
            </div>

            <div className="d-flex gap-2 justify-between align-center mb-3">
              <button 
                type="button" 
                disabled={timer > 0} 
                onClick={() => { setTimer(180); showToast('New 3-minute OTP generated!'); }}
                className="btn-text-link"
              >
                Resend OTP {timer > 0 && `(${formatTimer(timer)})`}
              </button>
              <span className="text-xs text-muted">3-Min Auto Expiry</span>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Verify & Enter OTA Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="ota-console-demo">
      <div className="console-nav">
        <div className="console-tabs">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Provisioning Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'usim' ? 'active' : ''}`}
            onClick={() => setActiveTab('usim')}
          >
            4G USIM Allocation
          </button>
          <button 
            className={`tab-btn ${activeTab === 'push' ? 'active' : ''}`}
            onClick={() => setActiveTab('push')}
          >
            Manual OTA Push
          </button>
        </div>
        <button className="btn btn-sm btn-outline" onClick={() => setIsLoggedIn(false)}>
          Logout ({hrmsId})
        </button>
      </div>

      <div className="console-metrics-row">
        <div className="metric-chip">
          <span className="metric-chip-label">TPS Utilization</span>
          <span className="metric-chip-value text-accent">1,840 TPS</span>
          <span className="metric-chip-sub">Peak Load: 2,500</span>
        </div>
        <div className="metric-chip">
          <span className="metric-chip-label">Active USIMs</span>
          <span className="metric-chip-value text-success">4.2M</span>
          <span className="metric-chip-sub">4G Pan-India</span>
        </div>
        <div className="metric-chip">
          <span className="metric-chip-label">Pending Provisioning</span>
          <span className="metric-chip-value text-warning">142</span>
          <span className="metric-chip-sub">Queue: Low Latency</span>
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <div className="telemetry-table-card">
          <div className="card-header-compact">
            <h5>Real-Time Firmware & SIM Dispatch Telemetry</h5>
            <span className="status-live">Live Streams Active</span>
          </div>
          <table className="demo-table">
            <thead>
              <tr>
                <th>Batch ID</th>
                <th>Target Circle</th>
                <th>Firmware Build</th>
                <th>Success Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono">#BSNL-OTA-992</td>
                <td>AP & Telangana</td>
                <td>v4.2.1-PROV</td>
                <td>99.8%</td>
                <td><span className="status-badge status-success">Completed</span></td>
              </tr>
              <tr>
                <td className="font-mono">#BSNL-OTA-993</td>
                <td>Karnataka South</td>
                <td>v4.2.1-PROV</td>
                <td>98.4%</td>
                <td><span className="status-badge status-primary">Streaming</span></td>
              </tr>
              <tr>
                <td className="font-mono">#BSNL-OTA-994</td>
                <td>Tamil Nadu</td>
                <td>v4.1.9-STABLE</td>
                <td>100%</td>
                <td><span className="status-badge status-success">Completed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'push' && (
        <div className="ota-push-panel">
          <h5>Trigger Manual OTA Payload Push</h5>
          <p className="text-muted text-sm mb-3">Broadcast SIM configuration and APN settings to target subscriber groups.</p>
          <div className="d-flex gap-2 align-center">
            <button 
              className="btn btn-primary" 
              onClick={handleTriggerOTA}
              disabled={pushStatus === 'pushing'}
            >
              {pushStatus === 'pushing' ? 'Broadcasting OTA Packets...' : 'Execute Manual OTA Broadcast'}
            </button>
            {pushStatus === 'success' && (
              <span className="text-success text-sm d-flex align-center gap-1">
                <CheckCircle size={14} /> Batch ACK Received!
              </span>
            )}
          </div>
        </div>
      )}

      {activeTab === 'usim' && (
        <div className="usim-panel">
          <h5>Dynamic USIM Allocation Engine</h5>
          <p className="text-muted text-sm">Managing ICCID & IMSI mapping across regional nodes.</p>
          <div className="code-preview-box">
            <code>
              {`// ICCID Range Provisioned: 8991 0042 9840 1029 441X
// Protocol: Dynamic SIM Allocation (DSA-202)
// Status: Sync OK (AP-Central Gateway)`}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}

/* 3. CVPS TWO-TIER APPROVAL WORKFLOW DEMO */
function CVPSWorkflowDemo({ showToast }) {
  const [services, setServices] = useState([
    { id: 'VAS-101', name: 'Caller Tunes (CRBT)', vendor: 'Wynk Media', status: 'TestMode Review', stage: 1 },
    { id: 'VAS-102', name: 'Devotional Audio Pack', vendor: 'Bhakti Net', status: 'BSNL Admin Approval', stage: 2 },
    { id: 'VAS-103', name: 'Sports SMS Alerts', vendor: 'CricPulse', status: 'Live in Production', stage: 3 }
  ]);
  const [newServiceName, setNewServiceName] = useState('');
  const [newVendor, setNewVendor] = useState('Pyro VAS Partner');

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newServiceName) return;
    const newService = {
      id: `VAS-${Math.floor(100 + Math.random() * 900)}`,
      name: newServiceName,
      vendor: newVendor,
      status: 'TestMode Review',
      stage: 1
    };
    setServices([newService, ...services]);
    setNewServiceName('');
    showToast(`Service '${newService.name}' submitted for Tier-1 TestMode Review!`);
  };

  const advanceStage = (id) => {
    setServices(services.map(s => {
      if (s.id === id) {
        if (s.stage === 1) {
          showToast(`Service ${s.id} approved by TestMode! Forwarded to BSNL Admin.`);
          return { ...s, stage: 2, status: 'BSNL Admin Approval' };
        } else if (s.stage === 2) {
          showToast(`Service ${s.id} approved by BSNL Admin! Now Live in Production.`);
          return { ...s, stage: 3, status: 'Live in Production' };
        }
      }
      return s;
    }));
  };

  return (
    <div className="cvps-demo">
      <div className="workflow-steps-indicator">
        <div className="step-item active">
          <div className="step-circle">1</div>
          <div className="step-label">Vendor Submission</div>
        </div>
        <div className="step-arrow"><ArrowRight size={16} /></div>
        <div className="step-item active">
          <div className="step-circle">2</div>
          <div className="step-label">TestMode Review</div>
        </div>
        <div className="step-arrow"><ArrowRight size={16} /></div>
        <div className="step-item active">
          <div className="step-circle">3</div>
          <div className="step-label">BSNL Admin Approval</div>
        </div>
      </div>

      <form onSubmit={handleAddService} className="demo-add-form mb-4">
        <input 
          type="text" 
          value={newServiceName} 
          onChange={(e) => setNewServiceName(e.target.value)}
          placeholder="New VAS Service Name (e.g. Cricket Live Feed)"
          className="form-input flex-grow"
          required
        />
        <input 
          type="text" 
          value={newVendor} 
          onChange={(e) => setNewVendor(e.target.value)}
          placeholder="Vendor Name"
          className="form-input"
          style={{ maxWidth: '180px' }}
        />
        <button type="submit" className="btn btn-primary">
          Submit Service
        </button>
      </form>

      <div className="services-list">
        {services.map(service => (
          <div key={service.id} className="service-card-item">
            <div className="service-meta">
              <span className="font-mono text-xs text-muted">{service.id}</span>
              <h5 className="service-title">{service.name}</h5>
              <span className="text-xs text-muted">Vendor: {service.vendor}</span>
            </div>

            <div className="service-status-pill">
              <span className={`status-pill stage-${service.stage}`}>
                {service.status}
              </span>
            </div>

            <div className="service-action">
              {service.stage < 3 ? (
                <button 
                  onClick={() => advanceStage(service.id)} 
                  className="btn btn-sm btn-outline"
                >
                  {service.stage === 1 ? 'Approve TestMode' : 'Grant BSNL Live'}
                </button>
              ) : (
                <span className="text-success text-xs font-bold d-flex align-center gap-1">
                  <CheckCircle size={14} /> Active & Billing
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. SCM COMMISSION BULK CSV DEMO */
function SCMBatchDemo({ showToast }) {
  const [selectedFileType, setSelectedFileType] = useState('prepaid');
  const [isProcessing, setIsProcessing] = useState(false);
  const [records, setRecords] = useState([
    { denom: '₹199 Plan', commPercent: '4.5%', margin: '₹8.95', zone: 'South Zone', status: 'Active' },
    { denom: '₹299 Plan', commPercent: '5.0%', margin: '₹14.95', zone: 'South Zone', status: 'Active' },
    { denom: '₹499 Plan', commPercent: '5.5%', margin: '₹27.44', zone: 'South Zone', status: 'Active' },
    { denom: '₹999 Annual', commPercent: '6.2%', margin: '₹61.93', zone: 'All Circles', status: 'Active' }
  ]);

  const handleSimulateBulkUpload = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setRecords(prev => [
        { denom: '₹1,499 Enterprise', commPercent: '7.0%', margin: '₹104.93', zone: 'AP & TS', status: 'Newly Added' },
        ...prev
      ]);
      showToast('Bulk CSV parsed successfully: 128 rows validated, 0 errors!');
    }, 1200);
  };

  const handleBlockchainExport = () => {
    showToast('Exporting immutable blockchain ledger as CSV...');
    setTimeout(() => {
      // Simulate real file download
      const csvData = "Denomination,Commission,Margin,Zone,LedgerHash\n" + 
        records.map(r => `${r.denom},${r.commPercent},${r.margin},${r.zone},0x9f4a7c...`).join("\n");
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BSNL_Commission_Ledger_${selectedFileType}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      showToast('Blockchain ledger CSV downloaded!');
    }, 600);
  };

  return (
    <div className="scm-demo">
      <div className="admin-badge-banner">
        <ShieldCheck size={16} />
        <span>Restricted Access: Authorized Admin Support (Role ID 6) Active</span>
      </div>

      <div className="demo-actions-bar mb-3">
        <div className="btn-group">
          <button 
            className={`btn btn-sm ${selectedFileType === 'prepaid' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedFileType('prepaid')}
          >
            Prepaid Commissions
          </button>
          <button 
            className={`btn btn-sm ${selectedFileType === 'postpaid' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedFileType('postpaid')}
          >
            Postpaid Slabs
          </button>
          <button 
            className={`btn btn-sm ${selectedFileType === 'landline' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedFileType('landline')}
          >
            Landline Margins
          </button>
        </div>

        <div className="d-flex gap-2">
          <button 
            onClick={handleSimulateBulkUpload} 
            disabled={isProcessing}
            className="btn btn-sm btn-outline d-flex align-center gap-1"
          >
            <RefreshCw size={14} className={isProcessing ? 'spin-icon' : ''} />
            {isProcessing ? 'Processing CSV...' : 'Simulate CSV Upload'}
          </button>
          <button 
            onClick={handleBlockchainExport}
            className="btn btn-sm btn-secondary d-flex align-center gap-1"
          >
            <Download size={14} />
            Export Blockchain CSV
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="demo-table">
          <thead>
            <tr>
              <th>Denomination</th>
              <th>Commission Rate</th>
              <th>Distributor Margin</th>
              <th>Applicable Zone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td className="font-bold">{r.denom}</td>
                <td><span className="badge badge-accent">{r.commPercent}</span></td>
                <td>{r.margin}</td>
                <td>{r.zone}</td>
                <td>
                  <span className={`status-badge ${r.status === 'Newly Added' ? 'status-primary' : 'status-success'}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
