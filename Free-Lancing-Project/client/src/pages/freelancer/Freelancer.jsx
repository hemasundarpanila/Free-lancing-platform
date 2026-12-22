import React, { useEffect, useState } from 'react';
import '../../styles/freelancer/freelancer.css';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Freelancer = () => {
  const [isDataUpdateOpen, setIsDataUpdateOpen] = useState(false);
  const navigate = useNavigate();
  const [freelancerData, setFreelancerData] = useState();
  const [skills, setSkills] = useState([]);
  const [description, setDescription] = useState('');
  const [freelancerId, setFreelancerId] = useState('');
  const [updateSkills, setUpdateSkills] = useState('');
  const [updateDescription, setUpdateDescription] = useState('');
  const [applicationsCount, setApplicationsCount] = useState([]);

  useEffect(() => {
    fetchUserData(localStorage.getItem('userId'));
    fetchApplications();
  }, []);

  const fetchUserData = async (id) => {
    api.get(`/fetch-freelancer/${id}`).then((response) => {
      setFreelancerData(response.data);
      if (response.data) {
        setFreelancerId(response.data._id);
        setSkills(response.data.skills);
        setDescription(response.data.description);
        setUpdateSkills(response.data.skills);
        setUpdateDescription(response.data.description);
      }
    });
  };

  const updateUserData = async () => {
    api.post(`/update-freelancer`, {
      freelancerId,
      updateSkills: updateSkills,
      description: updateDescription
    }).then((response) => {
      fetchUserData(localStorage.getItem('userId'));
      setIsDataUpdateOpen(false); // Close edit mode after update
    });
  };

  const fetchApplications = async () => {
    await api.get("/fetch-applications").then((response) => {
      setApplicationsCount(
        response.data.filter((application) => application.freelancerId === localStorage.getItem('userId'))
      );
    }).catch((err) => {
      console.log(err);
    });
  };

  return (
    <>
      {freelancerData ? (
        <div className="freelancer-home">

          <div className="home-cards">
            <Card className="stat-card">
              <h4>Current Projects</h4>
              <p>{freelancerData.currentProjects.length}</p>
              <Button variant="secondary" onClick={() => navigate('/my-projects')}>
                View Projects
              </Button>
            </Card>

            <Card className="stat-card">
              <h4>Completed</h4>
              <p>{freelancerData.completedProjects.length}</p>
              <Button variant="secondary" onClick={() => navigate('/my-projects')}>
                History
              </Button>
            </Card>

            <Card className="stat-card">
              <h4>Applications</h4>
              <p>{applicationsCount.length}</p>
              <Button variant="secondary" onClick={() => navigate('/myApplications')}>
                View Status
              </Button>
            </Card>

            <Card className="stat-card">
              <h4>Wallet</h4>
              <p>&#8377; {freelancerData.funds}</p>
              {/* <Button variant="accent">Withdraw</Button> */}
            </Card>
          </div>

          <Card className="freelancer-details" title={!isDataUpdateOpen ? "My Profile" : "Edit Profile"}>
            {!isDataUpdateOpen ? (
              <div className="freelancer-details-data">
                <span>
                  <h4>My Skills</h4>
                  <div className="skills">
                    {skills.length > 0 ? (
                      skills.map((skill) => <h5 className="skill" key={skill}>{skill}</h5>)
                    ) : (
                      <p>No skills added yet.</p>
                    )}
                  </div>
                </span>

                <span>
                  <h4>Description</h4>
                  <p>{description || "Please add a description to your profile."}</p>
                </span>

                <div className="update-actions">
                  <Button onClick={() => setIsDataUpdateOpen(true)}>Edit Profile</Button>
                </div>
              </div>
            ) : (
              <div className="freelancer-details-update">
                <Input
                  label="My Skills (comma separated)"
                  value={updateSkills}
                  onChange={(e) => setUpdateSkills(e.target.value)}
                />

                {/* Note: Input component is single line, for Description we might want a textarea but using Input for now or raw textarea styled */}
                <div className="input-group">
                  <textarea
                    className="input-field"
                    style={{ minHeight: '100px', resize: 'vertical' }}
                    placeholder=" "
                    value={updateDescription}
                    onChange={(e) => setUpdateDescription(e.target.value)}
                  />
                  <label className="input-label">Description</label>
                </div>

                <div className="update-actions" style={{ gap: '1rem' }}>
                  <Button variant="secondary" onClick={() => setIsDataUpdateOpen(false)}>Cancel</Button>
                  <Button onClick={updateUserData}>Save Changes</Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Freelancer;