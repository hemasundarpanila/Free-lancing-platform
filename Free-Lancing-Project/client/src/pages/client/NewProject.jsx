import React, { useState } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/client/newProject.css';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const NewProject = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState(0);
  const [skills, setSkills] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/new-project", {
        title,
        description,
        budget,
        skills,
        clientId: localStorage.getItem('userId'),
        clientName: localStorage.getItem('username'),
        clientEmail: localStorage.getItem('email')
      });
      alert("New project added!!");
      navigate('/client');
    } catch (err) {
      alert("Operation failed!!");
      console.log(err);
    }
  }

  return (
    <div className="new-project-page">
      <div className="ambient-light" style={{ top: '20%', right: '10%', opacity: 0.1 }} />

      <Card className="new-project-card" title="Post New Project">
        <form className="new-project-form" onSubmit={handleSubmit}>
          <Input
            label="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="input-group">
            <textarea
              className="input-field"
              style={{ minHeight: '150px', resize: 'vertical' }}
              placeholder=" "
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <label className="input-label">Project Description</label>
          </div>

          <div className="form-row">
            <Input
              label="Budget (in &#8377;)"
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
            />

            <Input
              label="Required Skills (comma separated)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <Button variant="secondary" onClick={() => navigate('/client')}>Cancel</Button>
            <Button type="submit" variant="primary">Post Project</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default NewProject;