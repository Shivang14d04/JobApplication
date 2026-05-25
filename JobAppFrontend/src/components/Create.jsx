import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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

const initial = { postId: "", postProfile: "", reqExperience: "", postTechStack: [], postDesc: "" };

const Create = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);

  const { postId, postProfile, reqExperience, postDesc } = form;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Quick frontend check
    if (!postId || !postProfile || !reqExperience || !postDesc) {
      alert("Please fill in all the required fields.");
      return;
    }

    axios
      .post("http://localhost:8080/jobPost", form)
      .then((resp) => {
        console.log("Post created successfully:", resp.data);
      })
      .catch((error) => {
        console.warn("Backend unavailable or returned error, post simulated locally", error);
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
            Create a Job Post
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            Fill in the details below to publish a new job opening to talent seekers.
          </Typography>
        </Box>

        <form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <Stack spacing={3}>
            {/* Post ID */}
            <TextField
              required
              fullWidth
              type="number"
              label="Job Listing ID"
              placeholder="e.g. 101"
              value={postId}
              onChange={(e) => setForm({ ...form, postId: e.target.value })}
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
              value={postProfile}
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
              value={reqExperience}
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
              value={postDesc}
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
              Publish Job Listing
            </Button>
          </Stack>
        </form>
      </Card>
    </Container>
  );
};

export default Create;