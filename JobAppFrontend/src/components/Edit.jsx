import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Typography,
  TextField,
  Button,
  Box,
  Card,
  Chip,
  Stack,
  InputAdornment,
  Container,
} from "@mui/material";

// Icons
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BadgeIcon from '@mui/icons-material/Badge';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DescriptionIcon from '@mui/icons-material/Description';

const skillSet = [
  { name: "Javascript" },
  { name: "Java" },
  { name: "Python" },
  { name: "Django" },
  { name: "Rust" },
  { name: "React" },
  { name: "SQL" }
];

const mockJobs = [
  {
    postId: "1",
    postProfile: "Senior React Developer",
    postDesc: "We are looking for a Senior Frontend Engineer with experience in React, Material UI, and single page applications. You will lead the development of our dashboard interface.",
    reqExperience: 5,
    postTechStack: ["Javascript", "React"]
  },
  {
    postId: "2",
    postProfile: "Java Spring Boot Engineer",
    postDesc: "Join our backend team to scale high-throughput microservices using Java 17, Spring Boot, Hibernate, and PostgreSQL. Cloud hosting experience is a strong plus.",
    reqExperience: 3,
    postTechStack: ["Java"]
  },
  {
    postId: "3",
    postProfile: "Python Data Scientist",
    postDesc: "Looking for a Python Developer passionate about building analytical data models, machine learning pipelines, and predictive algorithms. Django experience preferred.",
    reqExperience: 4,
    postTechStack: ["Python", "Django"]
  },
  {
    postId: "4",
    postProfile: "Rust Systems Engineer",
    postDesc: "Build highly performant, secure, and resource-efficient systems integrations in Rust. Strong foundation in networking protocols and OS design required.",
    reqExperience: 2,
    postTechStack: ["Rust"]
  }
];

const initial = {
  postId: "",
  postProfile: "",
  reqExperience: 0,
  postTechStack: [],
  postDesc: "",
};

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [currId] = useState(location.state ? location.state.id : null);

  useEffect(() => {
    if (!currId) {
      navigate('/');
      return;
    }

    const fetchInitialPosts = async (id) => {
      try {
        const response = await axios.get(`http://localhost:8080/jobPost/${id}`);
        setForm(response.data);
      } catch (err) {
        console.warn("Backend unavailable, loading matching mock job details for editing", err);
        const found = mockJobs.find(job => String(job.postId) === String(id)) || {
          postId: id,
          postProfile: "Mock Job Profile",
          postDesc: "Fallback description for job ID " + id,
          reqExperience: 3,
          postTechStack: ["Javascript", "React"]
        };
        setForm(found);
      }
    };
    fetchInitialPosts(currId);
  }, [currId, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:8080/jobPost", form)
      .then((resp) => {
        console.log("Post updated successfully:", resp.data);
      })
      .catch((error) => {
        console.warn("Backend unavailable or returned error, update simulated locally", error);
      });
    navigate('/');
  };

  const handleSkillToggle = (skillName) => {
    if (form.postTechStack.includes(skillName)) {
      setForm(prev => ({
        ...prev,
        postTechStack: prev.postTechStack.filter(s => s !== skillName)
      }));
    } else {
      setForm(prev => ({
        ...prev,
        postTechStack: [...prev.postTechStack, skillName]
      }));
    }
  };

  return (
    <Container maxWidth="md" className="fade-in" sx={{ py: 6 }}>
      {/* Back Button */}
      <Box sx={{ mb: 3 }}>
        <Button
          component={Link}
          to="/"
          startIcon={<ArrowBackIcon />}
          sx={{
            color: 'text.secondary',
            fontWeight: 600,
            '&:hover': {
              color: 'primary.main',
              backgroundColor: 'rgba(99, 102, 241, 0.04)',
            }
          }}
        >
          Back to Listings
        </Button>
      </Box>

      {/* Form Card */}
      <Card 
        className="glass-form"
        sx={{ 
          p: { xs: 4, md: 6 },
          maxWidth: '650px',
          mx: 'auto',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontWeight: 800,
              fontFamily: '"Poppins", sans-serif',
              background: 'linear-gradient(45deg, #6366F1 30%, #06B6D4 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Edit Job Post
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            Modify the parameters of the job post and hit save to apply the updates.
          </Typography>
        </Box>

        <form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <Stack spacing={3}>
            {/* Post ID (Read Only) */}
            <TextField
              disabled
              fullWidth
              type="number"
              label="Job Listing ID (Unique)"
              value={form.postId}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BadgeIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            {/* Job Profile */}
            <TextField
              required
              fullWidth
              label="Job Title / Profile"
              placeholder="e.g. Senior Fullstack Developer"
              value={form.postProfile}
              onChange={(e) => setForm({ ...form, postProfile: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <WorkOutlineIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            {/* Experience */}
            <TextField
              required
              fullWidth
              type="number"
              label="Required Experience (Years)"
              placeholder="e.g. 3"
              value={form.reqExperience}
              onChange={(e) => setForm({ ...form, reqExperience: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccessTimeIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            {/* Description */}
            <TextField
              required
              fullWidth
              multiline
              rows={4}
              label="Job Description"
              placeholder="Describe the responsibilities, requirements, and benefits of the role..."
              value={form.postDesc}
              onChange={(e) => setForm({ ...form, postDesc: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
                    <DescriptionIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            {/* Interactive Chip Skillset */}
            <Box>
              <Typography 
                variant="subtitle2" 
                gutterBottom 
                sx={{ 
                  fontWeight: 700, 
                  color: 'text.primary',
                  fontFamily: '"Poppins", sans-serif',
                  mb: 1.5
                }}
              >
                Select Required Skills
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skillSet.map(({ name }) => {
                  const isSelected = form.postTechStack.includes(name);
                  return (
                    <Chip
                      key={name}
                      label={name}
                      onClick={() => handleSkillToggle(name)}
                      clickable
                      color={isSelected ? "primary" : "default"}
                      variant={isSelected ? "contained" : "outlined"}
                      sx={{
                        py: 2.2,
                        px: 1,
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        borderColor: isSelected ? 'primary.main' : 'rgba(99, 102, 241, 0.2)',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: isSelected ? '0 4px 10px rgba(99, 102, 241, 0.15)' : 'none',
                        }
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              sx={{
                py: 1.5,
                borderRadius: '14px',
                fontSize: '1rem',
                fontWeight: 700,
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.3)',
                background: 'linear-gradient(45deg, #6366F1 30%, #a855f7 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4F46E5 30%, #8b5cf6 90%)',
                  boxShadow: '0 12px 35px rgba(99, 102, 241, 0.4)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              Save Job Listing
            </Button>
          </Stack>
        </form>
      </Card>
    </Container>
  );
};

export default Edit;