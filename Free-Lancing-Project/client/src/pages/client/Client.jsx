import React, { useEffect, useState, useCallback } from 'react';
import api from '../../api/axios';
import '../../styles/client/client.css';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Client = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [displayProjects, setDisplayProjects] = useState([]);

  const fetchProjects = useCallback(async () => {
    try {
      const response = await api.get('/fetch-projects');
      const pros = response.data.filter(pro => pro.clientId === localStorage.getItem('userId'));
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
      if (status === "Un Assigned") {
        filtered = projects.filter(p => p.status === "Available");
      } else if (status === "In Progress") {
        filtered = projects.filter(p => p.status === "Assigned");
      } else if (status === "Completed") {
        filtered = projects.filter(p => p.status === "Completed");
      }
      setDisplayProjects([...filtered].reverse());
    }
  };

  return (
    <div className="client-projects-page">
      <div className="client-projects-list">
        <div className="client-projects-header">
          <h3>My Projects</h3>
          <select
            className="status-select"
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Un Assigned">Un Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="projects-grid">
          {displayProjects.length > 0 ? (
            displayProjects.map((project) => (
              <Card
                key={project._id}
                className="listed-project"
                onClick={() => navigate(`/client-project/${project._id}`)}
              >
                <div className='project-card-header'>
                  <h4>{project.title}</h4>
                  <span className={`status-badge ${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>

                <p className="project-date">Posted on: {new Date(project.postedDate).toLocaleDateString()}</p>
                <p className="project-description-preview">{project.description}</p>

                <div className="project-card-footer">
                  <span className="budget">Budget: &#8377; {project.budget}</span>
                  <Button variant="secondary" size="sm">View Details</Button>
                </div>
              </Card>
            ))
          ) : (
            <p className="no-projects">No projects found. Post a new one to get started!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Client;