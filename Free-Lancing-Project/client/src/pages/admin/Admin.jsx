import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import '../../styles/admin/admin.css';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Admin = () => {
  const navigate = useNavigate();
  const [projectsCount, setProjectsCount] = useState(0);
  const [completedProsCount, setCompletedProsCount] = useState(0);
  const [applicationsCount, setApplicationsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);

  useEffect(() => {
    fetchProjects();
    fetchApplications();
    fetchUsers();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await api.get("/fetch-projects");
      setProjectsCount(response.data.length);
      const comPros = response.data.filter((pro) => pro.status === "Completed");
      setCompletedProsCount(comPros.length);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await api.get("/fetch-applications");
      setApplicationsCount(response.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get("/fetch-users");
      setUsersCount(response.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
      </div>

      <div className="home-cards">
        <Card className="admin-stat-card">
          <h4>All Projects</h4>
          <p>{projectsCount}</p>
          <Button variant="secondary" className="admin-action-btn" onClick={() => navigate('/admin-projects')}>View Projects</Button>
        </Card>

        <Card className="admin-stat-card">
          <h4>Completed Projects</h4>
          <p>{completedProsCount}</p>
          <Button variant="secondary" className="admin-action-btn" onClick={() => navigate('/admin-projects')}>View Completed</Button>
        </Card>

        <Card className="admin-stat-card">
          <h4>Total Applications</h4>
          <p>{applicationsCount}</p>
          <Button variant="secondary" className="admin-action-btn" onClick={() => navigate('/admin-applications')}>View Applications</Button>
        </Card>

        <Card className="admin-stat-card">
          <h4>Registered Users</h4>
          <p>{usersCount}</p>
          <Button variant="secondary" className="admin-action-btn" onClick={() => navigate('/all-users')}>View Users</Button>
        </Card>
      </div>
    </div>
  );
};

export default Admin;