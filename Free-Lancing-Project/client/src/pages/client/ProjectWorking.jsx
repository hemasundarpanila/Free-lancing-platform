import React, { useEffect, useState, useCallback } from 'react';
import '../../styles/client/ProjectWorking.css';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import FloatingChat from '../../components/FloatingChat/FloatingChat';

const ProjectWorking = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState();

  const fetchProject = useCallback(async (id) => {
    try {
      const response = await api.get(`/fetch-project/${id}`);
      setProject(response.data);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchProject(params['id']);
  }, [params, fetchProject]);

  const handleApproveSubmission = async () => {
    try {
      await api.get(`/approve-submission/${params['id']}`);
      fetchProject(params['id']);
      alert("Submission approved!!");
    } catch (err) {
      console.log(err);
    }
  };

  const handleRejectSubmission = async () => {
    try {
      await api.get(`/reject-submission/${params['id']}`);
      fetchProject(params['id']);
      alert("Submission rejected!!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="project-working-page container py-5">
      <div className="ambient-light" style={{ top: '15%', left: '20%', opacity: 0.05 }} />

      {project ? (
        <div className="working-layout-single">
          <div className="working-main">
            <Card className="project-detail-card" title={project.title}>
              <p className="project-desc">{project.description}</p>

              <div className="project-meta-row mt-4">
                <div className="meta-block">
                  <label>Budget</label>
                  <p className="h5 text-accent">&#8377; {project.budget}</p>
                </div>
                <div className="meta-block">
                  <label>Required Skills</label>
                  <div className="tag-cloud">
                    {project.skills.map((skill) => (
                      <span key={skill} className="skill-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {project.freelancerId ? (
              <Card className="delivery-card mt-4" title="Project Delivery Status">
                {project.submission ? (
                  <div className="submission-details">
                    <div className="submission-links mb-4">
                      <div className="link-item mb-3">
                        <label className="d-block small text-tertiary">Product / Result Link</label>
                        <a href={project.projectLink} target='_blank' rel='noreferrer' className="text-accent text-decoration-underline">{project.projectLink}</a>
                      </div>
                      <div className="link-item">
                        <label className="d-block small text-tertiary">Documentation / Manual</label>
                        <a href={project.manualLink} target='_blank' rel='noreferrer' className="text-accent text-decoration-underline">{project.manualLink}</a>
                      </div>
                    </div>

                    <div className="submission-description mb-4 p-3 bg-surface-void rounded">
                      <label className="d-block small text-tertiary mb-2">Freelancer's Note</label>
                      <p className="small mb-0 text-secondary">{project.submissionDescription}</p>
                    </div>

                    {project.submissionAccepted ? (
                      <div className="status-success p-3 rounded text-center" style={{ border: '1px solid var(--accent-success)' }}>
                        <h5 className="text-success mb-0">✓ Project Successfully Completed</h5>
                      </div>
                    ) : (
                      <div className="action-row d-flex gap-3">
                        <Button className="flex-grow-1" onClick={handleApproveSubmission}>Approve & Release Funds</Button>
                        <Button className="flex-grow-1" variant="secondary" onClick={handleRejectSubmission}>Request Changes</Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="no-submission text-center p-4">
                    <p className="text-secondary mb-0">The freelancer hasn't submitted their work yet. You can chat with them using the widget below.</p>
                  </div>
                )}
              </Card>
            ) : (
              <Card className="no-assignment-card mt-4">
                <div className="text-center p-4">
                  <div className="status-indicator-large mb-3">
                    <span className="dot pulse"></span>
                    <span className="text-tertiary small text-uppercase fw-bold">Awaiting Recruitment</span>
                  </div>
                  <h4 className="mb-3">No Freelancer Assigned Yet</h4>
                  <p className="text-secondary mb-4">Review the proposals you've received for this project to start the collaboration.</p>
                  <Button onClick={() => navigate(`/project-applications?projectId=${project._id}`)}>
                    View Pending Proposals ({project.bids.length})
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {project.freelancerId && (
            <FloatingChat projectId={params['id']} isFreelancer={false} />
          )}
        </div>
      ) : (
        <div className="loading-state">Loading work environment...</div>
      )}
    </div>
  );
};

export default ProjectWorking;