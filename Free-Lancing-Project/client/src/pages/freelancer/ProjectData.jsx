import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import '../../styles/freelancer/ProjectData.css';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import FloatingChat from '../../components/FloatingChat/FloatingChat';

const ProjectData = () => {
  const params = useParams();

  const [project, setProject] = useState();
  const [clientId, setClientId] = useState('');
  const freelancerId = localStorage.getItem('userId');
  const [projectId, setProjectId] = useState(params['id']);
  const [proposal, setProposal] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');

  const [projectLink, setProjectLink] = useState('');
  const [manualLink, setManualLink] = useState('');
  const [submissionDescription, setSubmissionDescription] = useState('');

  const fetchProject = useCallback(async (id) => {
    try {
      const response = await api.get(`/fetch-project/${id}`);
      setProject(response.data);
      setProjectId(response.data._id);
      setClientId(response.data.clientId);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchProject(params['id']);
  }, [params, fetchProject]);

  const handleBidding = async () => {
    try {
      await api.post("/make-bid", { clientId, freelancerId, projectId, proposal, bidAmount, estimatedTime });
      setProposal('');
      setBidAmount('');
      setEstimatedTime('');
      alert("Bidding successful!!");
      fetchProject(params['id']);
    } catch (err) {
      alert("Bidding failed!! Try again!");
    }
  };

  const handleProjectSubmission = async () => {
    try {
      await api.post("/submit-project", { clientId, freelancerId, projectId, projectLink, manualLink, submissionDescription });
      setProjectLink('');
      setManualLink('');
      setSubmissionDescription('');
      alert("Submission successful!!");
      fetchProject(params['id']);
    } catch (err) {
      alert("Submission failed!! Try again!");
    }
  };

  return (
    <div className="project-data-page">
      <div className="ambient-light" style={{ top: '10%', left: '30%', opacity: 0.05 }} />

      {project ? (
        <div className="project-data-container-single">
          <div className="project-main-content">
            <Card className="project-info-card" title={project.title}>
              <div className="project-description">
                <p>{project.description}</p>
              </div>

              <div className="project-meta-grid">
                <div className="meta-item">
                  <label>Required Skills</label>
                  <div className="skill-tags">
                    {project.skills.map((skill) => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
                <div className="meta-item">
                  <label>Budget</label>
                  <p className="budget-value">&#8377; {project.budget}</p>
                </div>
                <div className="meta-item">
                  <label>Status</label>
                  <span className={`status-pill ${project.status.toLowerCase()}`}>{project.status}</span>
                </div>
              </div>
            </Card>

            {/* Proposal Form */}
            {project.status === "Available" && (
              <Card className="action-card" title="Send Your Proposal">
                <form onSubmit={(e) => { e.preventDefault(); handleBidding(); }}>
                  <div className="form-row">
                    <Input
                      label="Your Bid (₹)"
                      type="number"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      required
                    />
                    <Input
                      label="Estimated Time (days)"
                      type="number"
                      value={estimatedTime}
                      onChange={(e) => setEstimatedTime(e.target.value)}
                      required
                    />
                  </div>

                  <div className="input-group">
                    <textarea
                      className="input-field"
                      style={{ minHeight: '120px' }}
                      placeholder=" "
                      value={proposal}
                      onChange={(e) => setProposal(e.target.value)}
                      required
                    />
                    <label className="input-label">Describe your proposal</label>
                  </div>

                  {!project.bids.includes(localStorage.getItem('userId')) ? (
                    <Button type="submit">Post Bid</Button>
                  ) : (
                    <Button variant="secondary" disabled>Already Bidded</Button>
                  )}
                </form>
              </Card>
            )}

            {/* Submission Form */}
            {project.freelancerId === localStorage.getItem('userId') && (
              <Card className="action-card" title="Project Submission">
                {project.submissionAccepted ? (
                  <div className="success-message">
                    <p>Project completed and payment released!</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); handleProjectSubmission(); }}>
                    <Input
                      label="Project Link (GitHub/Drive)"
                      value={projectLink}
                      onChange={(e) => setProjectLink(e.target.value)}
                      required
                    />
                    <Input
                      label="Manual / Documentation Link"
                      value={manualLink}
                      onChange={(e) => setManualLink(e.target.value)}
                    />

                    <div className="input-group">
                      <textarea
                        className="input-field"
                        style={{ minHeight: '120px' }}
                        placeholder=" "
                        value={submissionDescription}
                        onChange={(e) => setSubmissionDescription(e.target.value)}
                        required
                      />
                      <label className="input-label">Describe your work</label>
                    </div>

                    {project.submission ? (
                      <Button variant="secondary" disabled>Already Submitted</Button>
                    ) : (
                      <Button type="submit">Submit Project</Button>
                    )}
                  </form>
                )}
              </Card>
            )}
          </div>

          {(project.freelancerId === localStorage.getItem('userId')) && (
            <FloatingChat projectId={params['id']} isFreelancer={true} />
          )}
        </div>
      ) : (
        <div className="loading">Loading project details...</div>
      )}
    </div>
  );
};

export default ProjectData;