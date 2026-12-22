import React, { useEffect, useState, useCallback } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/freelancer/MyProjects.css';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const MyProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [displayProjects, setDisplayProjects] = useState([]);

  const fetchProjects = useCallback(async () => {
    try {
      const response = await api.get('/fetch-projects');
      const pros = response.data.filter(pro => pro.freelancerId === localStorage.getItem('userId'));
      setProjects(pros);
      setDisplayProjects([...pros].reverse());
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleFilterChange = (status) => {
    if (status === "") {
      setDisplayProjects([...projects].reverse());
    } else {
      let filtered;
      if (status === "In Progress") {
        filtered = projects.filter(p => p.status === "Assigned");
      } else if (status === "Completed") {
        filtered = projects.filter(p => p.status === "Completed");
      } else {
        filtered = projects;
      }
      setDisplayProjects([...filtered].reverse());
    }
  };

  return (
    <div className="my-projects-page container py-5">
      <div className="ambient-light" style={{ top: '20%', left: '10%', opacity: 0.1 }} />

      <div className="projects-header mb-5 d-flex justify-content-between align-items-center">
        <div>
          <h1 className="h2 mb-2">My Creative Projects</h1>
          <p className="text-secondary mb-0">Manage your active and completed collaborations</p>
        </div>
        <select
          className="status-select-minimal"
          onChange={(e) => handleFilterChange(e.target.value)}
        >
          <option value="">All Projects</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="projects-grid">
        {displayProjects.length > 0 ? (
          displayProjects.map((project) => (
            <Card
              key={project._id}
              className="my-project-card mb-4"
              onClick={() => navigate(`/project/${project._id}`)}
            >
              <div className="project-card-header d-flex justify-content-between align-items-start mb-3">
                <div className="title-area">
                  <h3 className="h5 mb-1">{project.title}</h3>
                  <p className="small text-secondary mb-0">Started on {new Date(project.postedDate).toLocaleDateString()}</p>
                </div>
                <span className={`status-pill ${project.status.toLowerCase()}`}>
                  {project.status === 'Assigned' ? 'In Progress' : project.status}
                </span>
              </div>

              <p className="project-description mb-4 text-secondary">{project.description}</p>

              <div className="project-card-footer pt-3 border-top d-flex justify-content-between align-items-center">
                <div className="project-meta">
                  <span className="budget-tag mb-0 h6 text-accent">Budget: &#8377; {project.budget}</span>
                </div>
                <Button variant="secondary" size="sm">Manage & Collaboration</Button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="text-center p-5 empty-state-card">
            <div className="empty-state-content">
              <p className="text-secondary h5 mb-4">No projects found in this category.</p>
              <Button onClick={() => navigate('/all-projects')}>Explore New Opportunities</Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyProjects;