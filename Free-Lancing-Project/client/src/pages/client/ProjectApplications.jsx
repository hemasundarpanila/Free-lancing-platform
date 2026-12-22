import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../styles/client/ClientApplications.css';
import api from '../../api/axios';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ProjectApplications = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  const [displayApplications, setDisplayApplications] = useState([]);
  const [projectTitles, setProjectTitles] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const fetchApplications = useCallback(async () => {
    try {
      const response = await api.get("/fetch-applications");
      const clientApps = response.data.filter((app) => app.clientId === localStorage.getItem('userId'));
      setApplications(clientApps);

      const titles = [...new Set(clientApps.map(app => app.title))];
      setProjectTitles(titles);

      // Handle URL query param for specific project
      const queryParams = new URLSearchParams(location.search);
      const projId = queryParams.get('projectId');

      if (projId) {
        const filtered = clientApps.filter(app => app.projectId === projId);
        setDisplayApplications([...filtered].reverse());
        if (filtered.length > 0) setSelectedProjectId(projId);
      } else {
        setDisplayApplications([...clientApps].reverse());
      }
    } catch (err) {
      console.log(err);
    }
  }, [location.search]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handleApprove = async (id) => {
    try {
      await api.get(`/approve-application/${id}`);
      alert("Application approved!");
      fetchApplications();
    } catch (err) {
      alert("Operation failed!!");
    }
  };

  const handleReject = async (id) => {
    try {
      await api.get(`/reject-application/${id}`);
      alert("Application rejected!!");
      fetchApplications();
    } catch (err) {
      alert("Operation failed!!");
    }
  };

  const handleFilterChange = (value) => {
    if (value === '') {
      setDisplayApplications([...applications].reverse());
      navigate('/project-applications');
    } else {
      setDisplayApplications(applications.filter((app) => app.title === value).reverse());
    }
  };

  return (
    <div className="client-applications-page container py-5">
      <div className="ambient-light" style={{ top: '10%', right: '5%', opacity: 0.1 }} />

      <header className="page-header mb-5 d-flex justify-content-between align-items-end">
        <div>
          <h1 className="h2 mb-2">Project Proposals</h1>
          <p className="text-secondary">Review your project applications and manage collaborations</p>
        </div>

        <div className="filter-wrapper" style={{ minWidth: '250px' }}>
          <label className="small text-tertiary text-uppercase fw-bold mb-2 d-block">Filter by Project</label>
          <select className="status-select-minimal w-100" onChange={(e) => handleFilterChange(e.target.value)}>
            <option value="">All Projects</option>
            {projectTitles.map((title) => (
              <option key={title} value={title}>{title}</option>
            ))}
          </select>
        </div>
      </header>

      <div className="applications-stack">
        {displayApplications.length > 0 ? displayApplications.map((application) => (
          <Card key={application._id} className="application-card mb-4" hover={false}>
            <div className="row g-0">
              <div
                className="col-md-6 p-4 border-end border-dark border-opacity-25 clickable-section"
                onClick={() => navigate(`/client-project/${application.projectId}`)}
                style={{ cursor: 'pointer', transition: 'background 0.3s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <label className="text-tertiary small text-uppercase fw-bold m-0">Project Context</label>
                  <span className="text-accent small fw-medium">View Project →</span>
                </div>
                <h3 className="h5 mb-2">{application.title}</h3>
                <p className="small text-secondary mb-4">{application.description}</p>

                <div className="meta-footer pt-3 border-top border-dark border-opacity-10">
                  <div className="row">
                    <div className="col-6">
                      <span className="small text-tertiary d-block">Original Budget</span>
                      <span className="h6 text-accent">&#8377; {application.budget}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6 p-4 bg-surface-depth">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <label className="text-tertiary small text-uppercase fw-bold m-0">Proposal from @{application.freelancerName}</label>
                  <span className={`status-pill ${application.status.toLowerCase()}`}>
                    {application.status}
                  </span>
                </div>

                <div className="proposal-content-wrapper mb-4">
                  <p className="proposal-content small text-secondary italic" style={{ fontStyle: 'italic', borderLeft: '2px solid var(--accent-lime-muted)', paddingLeft: '1rem' }}>
                    "{application.proposal}"
                  </p>
                </div>

                <div className="proposal-stats row g-3 mb-4">
                  <div className="col-6">
                    <label className="small text-tertiary d-block">Proposed Rate</label>
                    <p className="h5 mb-0 text-accent fw-bold">&#8377; {application.bidAmount}</p>
                  </div>
                  <div className="col-6">
                    <label className="small text-tertiary d-block">Est. Delivery</label>
                    <p className="h5 mb-0 text-primary">{application.estimatedTime} Days</p>
                  </div>
                </div>

                <div className="action-btns pt-3 border-top border-dark border-opacity-10">
                  {application.status === 'Pending' ? (
                    <div className="d-flex gap-2">
                      <Button size="sm" onClick={() => handleApprove(application._id)} className="flex-grow-1">Approve & Assign</Button>
                      <Button size="sm" variant="secondary" onClick={() => handleReject(application._id)}>Decline</Button>
                    </div>
                  ) : (
                    <div className="d-flex align-items-center gap-2">
                      <div className={`status-dot ${application.status.toLowerCase()}`} />
                      <p className="small text-secondary mb-0">Status: <b className="text-primary">{application.status}</b></p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )) : (
          <Card className="text-center p-5">
            <p className="text-secondary mb-0 h5">No applications received for your projects yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProjectApplications;
