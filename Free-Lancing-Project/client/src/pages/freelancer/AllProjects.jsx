import React, { useEffect, useState, useCallback } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/freelancer/AllProjects.css';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const AllProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [displayprojects, setDisplayProjects] = useState([]);
  const [allSkills, setAllSkills] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState([]);

  const fetchProjects = useCallback(async () => {
    try {
      const response = await api.get('/fetch-projects');
      setProjects(response.data);
      setDisplayProjects([...response.data].reverse());

      const skills = [];
      response.data.forEach((project) => {
        project.skills.forEach((skill) => {
          if (!skills.includes(skill)) {
            skills.push(skill);
          }
        });
      });
      setAllSkills(skills);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (categoryFilter.length > 0) {
      setDisplayProjects(projects.filter(project => categoryFilter.every(skill => project.skills.includes(skill))).reverse());
    } else {
      setDisplayProjects([...projects].reverse());
    }
  }, [categoryFilter, projects]);

  const handleCategoryCheckBox = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setCategoryFilter([...categoryFilter, value]);
    } else {
      setCategoryFilter(categoryFilter.filter(s => s !== value));
    }
  };

  return (
    <div className="all-projects-page container py-5">
      <div className="ambient-light" style={{ top: '5%', right: '5%', opacity: 0.05 }} />

      <div className="row g-4">
        <aside className="col-lg-3">
          <Card title="Filters">
            <div className="filter-section">
              <label className="filter-label mb-3 d-block">Skills</label>
              <div className="filter-options">
                {allSkills.map((skill) => (
                  <div className="form-check custom-check mb-2" key={skill}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value={skill}
                      id={`skill-${skill}`}
                      onChange={handleCategoryCheckBox}
                    />
                    <label className="form-check-label" htmlFor={`skill-${skill}`}>
                      {skill}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </aside>

        <main className="col-lg-9">
          <div className="projects-header mb-4">
            <h3>Browse Projects</h3>
            <p className="text-secondary">{displayprojects.length} opportunities available</p>
          </div>

          <div className="projects-list">
            {displayprojects.length > 0 ? displayprojects.map((project) => (
              <Card key={project._id} className="project-list-item mb-4" onClick={() => navigate(`/project/${project._id}`)}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h4>{project.title}</h4>
                  <p className="small text-secondary">{new Date(project.postedDate).toLocaleDateString()}</p>
                </div>

                <p className="project-desc mb-4 text-secondary">{project.description}</p>

                <div className="project-tags mb-4">
                  {project.skills.map((skill) => (
                    <span key={skill} className="skill-tag me-2 mb-2 badge bg-dark">{skill}</span>
                  ))}
                </div>

                <div className="project-card-footer pt-3 border-top d-flex justify-content-between align-items-center">
                  <div className="bid-stats">
                    <span className="me-3"><b>{project.bids.length}</b> bids</span>
                    <span>Avg: <b>&#8377; {project.bids.length > 0 ? (project.bidAmounts.reduce((a, b) => a + b, 0) / project.bids.length).toFixed(0) : 0}</b></span>
                  </div>
                  <div className="budget-info text-end">
                    <span className="d-block small text-secondary">Budget</span>
                    <span className="h5 mb-0 text-accent">&#8377; {project.budget}</span>
                  </div>
                </div>
              </Card>
            )) : <p>No projects match your current filters.</p>}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllProjects;