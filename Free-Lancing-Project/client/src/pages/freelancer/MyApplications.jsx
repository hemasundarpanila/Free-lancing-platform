import React, { useEffect, useState, useCallback } from 'react';
import '../../styles/freelancer/MyApplications.css';
import api from '../../api/axios';
import Card from '../../components/ui/Card';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  const fetchApplications = useCallback(async () => {
    try {
      const response = await api.get("/fetch-applications");
      setApplications(response.data.filter(app => app.freelancerId === localStorage.getItem('userId')).reverse());
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  return (
    <div className="user-applications-page container py-5">
      <div className="ambient-light" style={{ top: '20%', right: '10%', opacity: 0.1 }} />

      <header className="page-header mb-5">
        <h1 className="h2 mb-2">My Applications</h1>
        <p className="text-secondary">Track the status of your project proposals</p>
      </header>

      <div className="applications-stack">
        {applications.length > 0 ? applications.map((application) => (
          <Card key={application._id} className="application-card mb-4">
            <div className="row g-0">
              <div className="col-md-7 p-4 border-end border-dark">
                <label className="text-tertiary small text-uppercase fw-bold mb-2 d-block">Project Details</label>
                <h3 className="h5 mb-3">{application.title}</h3>
                <p className="small text-secondary mb-4">{application.description}</p>

                <div className="skill-tags mb-4">
                  {application.requiredSkills.map((skill) => (
                    <span key={skill} className="skill-badge me-2 mb-2 d-inline-block p-1 px-2 small bg-dark rounded">{skill}</span>
                  ))}
                </div>

                <div className="meta-footer pt-3 border-top border-dark border-opacity-25">
                  <span className="small text-secondary d-block">Client's Budget</span>
                  <span className="h6 mb-0 text-accent">&#8377; {application.budget}</span>
                </div>
              </div>

              <div className="col-md-5 p-4 bg-surface-depth rounded-end">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <label className="text-tertiary small text-uppercase fw-bold m-0">Your Proposal</label>
                  <span className={`status-pill ${application.status.toLowerCase()}`}>
                    {application.status}
                  </span>
                </div>

                <p className="proposal-text-preview small text-secondary mb-4 italic" style={{ fontStyle: 'italic' }}>"{application.proposal}"</p>

                <div className="proposal-meta row g-3">
                  <div className="col-6">
                    <label className="small text-tertiary d-block">Your Bid</label>
                    <p className="h6 mb-0">&#8377; {application.bidAmount}</p>
                  </div>
                  <div className="col-6">
                    <label className="small text-tertiary d-block">Timeline</label>
                    <p className="h6 mb-0">{application.estimatedTime} Days</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )) : (
          <Card className="text-center p-5">
            <p className="text-secondary mb-0 h5">You haven't applied to any projects yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyApplications;