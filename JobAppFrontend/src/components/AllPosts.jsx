import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  Chip,
  Stack,
  IconButton,
  Button,
  Container,
  Skeleton,
  Tooltip,
} from "@mui/material";

// Icons
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import CodeIcon from '@mui/icons-material/Code';

const mockJobs = [
  {
    postId: "1",
    postProfile: "Senior React Developer",
    postDesc: "We are looking for a Senior Frontend Engineer with experience in React, Material UI, and single page applications. You will lead the development of our dashboard interface.",
    reqExperience: 5,
    postTechStack: ["Javascript", "React", "MUI"]
  },
  {
    postId: "2",
    postProfile: "Java Spring Boot Engineer",
    postDesc: "Join our backend team to scale high-throughput microservices using Java 17, Spring Boot, Hibernate, and PostgreSQL. Cloud hosting experience is a strong plus.",
    reqExperience: 3,
    postTechStack: ["Java", "Spring Boot", "SQL"]
  },
  {
    postId: "3",
    postProfile: "Python Data Scientist",
    postDesc: "Looking for a Python Developer passionate about building analytical data models, machine learning pipelines, and predictive algorithms. Django experience preferred.",
    reqExperience: 4,
    postTechStack: ["Python", "Django", "Machine Learning"]
  },
  {
    postId: "4",
    postProfile: "Rust Systems Engineer",
    postDesc: "Build highly performant, secure, and resource-efficient systems integrations in Rust. Strong foundation in networking protocols and OS design required.",
    reqExperience: 2,
    postTechStack: ["Rust", "Systems Programming"]
  }
];

const categories = ["All", "Java", "Javascript", "Python", "React", "Rust", "Django"];

const AllPosts = () => {
  const [query, setQuery] = useState("");
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate("/edit", { state: { id } });
  };

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8080/jobPosts/keyword/${query}`);
        setPost(response.data);
      } catch (err) {
        console.warn("Backend unavailable, using filtered mock data", err);
        const filtered = mockJobs.filter(job => 
          job.postProfile.toLowerCase().includes(query.toLowerCase()) ||
          job.postDesc.toLowerCase().includes(query.toLowerCase()) ||
          job.postTechStack.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
        );
        setPost(filtered);
      } finally {
        setLoading(false);
      }
    };

    const fetchInitialPosts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:8080/jobPosts`);
        setPost(response.data);
      } catch (err) {
        console.warn("Backend unavailable, using mock data", err);
        setPost(mockJobs);
      } finally {
        setLoading(false);
      }
    };

    if (query.length === 0) {
      fetchInitialPosts();
    } else if (query.length > 2) {
      fetchPosts();
    } else {
      // Don't fetch yet for short queries, but clear loading if it is set
      setLoading(false);
    }
  }, [query]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/jobPost/${id}`);
      setPost(prev => prev ? prev.filter(p => p.postId !== id) : null);
    } catch (err) {
      console.warn("Backend delete failed, performing local state deletion instead", err);
      setPost(prev => prev ? prev.filter(p => p.postId !== id) : null);
    }
  };

  return (
    <Container maxWidth="xl" className="fade-in" sx={{ pb: 8 }}>
      {/* Hero Search Section */}
      <Box sx={{ py: { xs: 4, md: 6 }, textAlign: 'center' }}>
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: 800,
            fontFamily: '"Poppins", sans-serif',
            fontSize: { xs: '2rem', md: '3rem' },
            background: 'linear-gradient(45deg, #6366F1 30%, #06B6D4 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-1px',
            mb: 1,
          }}
        >
          Discover Your Next Opportunity
        </Typography>
        <Typography
          variant="subtitle1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: '600px', mx: 'auto', px: 2, fontWeight: 500 }}
        >
          Explore premium tech jobs, connect with modern startups, and fast-track your coding career.
        </Typography>

        <Box sx={{ maxWidth: '650px', mx: 'auto', mb: 4, px: 2 }}>
          <TextField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for roles, skills, or keywords..."
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'primary.main', ml: 1 }} />
                </InputAdornment>
              ),
              endAdornment: query && (
                <InputAdornment position="end">
                  <IconButton onClick={() => setQuery("")} size="small">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              )
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(8px)',
                borderRadius: '30px',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 12px 35px rgba(99, 102, 241, 0.08)',
                  borderColor: 'primary.light',
                },
                '&.Mui-focused': {
                  boxShadow: '0 12px 35px rgba(99, 102, 241, 0.12)',
                  borderColor: 'primary.main',
                }
              }
            }}
          />
        </Box>

        {/* Filter Tags */}
        <Stack
          direction="row"
          spacing={1}
          justifyContent="center"
          flexWrap="wrap"
          useFlexGap
          sx={{ gap: 1.5, px: 2 }}
        >
          {categories.map((cat) => {
            const isSelected = (cat === 'All' && query === '') || (query.toLowerCase() === cat.toLowerCase());
            return (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setQuery(cat === 'All' ? '' : cat)}
                clickable
                sx={{
                  px: 1.5,
                  py: 2.2,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: isSelected ? 'primary.main' : 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(6px)',
                  border: '1px solid',
                  borderColor: isSelected ? 'primary.main' : 'rgba(99, 102, 241, 0.15)',
                  color: isSelected ? '#ffffff' : 'text.primary',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    backgroundColor: isSelected ? 'primary.dark' : 'rgba(99, 102, 241, 0.1)',
                    borderColor: 'primary.light',
                  }
                }}
              />
            );
          })}
        </Stack>
      </Box>

      {/* Grid Content / Skeletons */}
      {loading ? (
        <Grid container spacing={3} sx={{ px: 2 }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Grid item key={i} xs={12} md={6} lg={4}>
              <Card className="glass-card" sx={{ p: 4, height: '100%', minHeight: '260px' }}>
                <Skeleton variant="text" width="70%" height={36} />
                <Skeleton variant="text" width="30%" height={24} sx={{ my: 1.5 }} />
                <Skeleton variant="rectangular" height={60} sx={{ my: 2, borderRadius: '8px' }} />
                <Skeleton variant="text" width="90%" />
                <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                  <Skeleton variant="circular" width={32} height={32} />
                  <Skeleton variant="circular" width={32} height={32} />
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : post && post.length > 0 ? (
        <Grid container spacing={3.5} sx={{ px: 2, mt: 1 }}>
          {post.map((p) => (
            <Grid key={p.postId} item xs={12} md={6} lg={4}>
              <Card 
                className="glass-card" 
                sx={{ 
                  p: 3.5, 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                {/* Header Action Buttons (Top-Right absolute placement) */}
                <Stack 
                  direction="row" 
                  spacing={1} 
                  sx={{ 
                    position: 'absolute', 
                    top: 20, 
                    right: 20 
                  }}
                >
                  <Tooltip title="Edit Post">
                    <IconButton 
                      onClick={() => handleEdit(p.postId)}
                      size="small"
                      sx={{
                        color: 'primary.main',
                        backgroundColor: 'rgba(99, 102, 241, 0.06)',
                        border: '1px solid rgba(99, 102, 241, 0.1)',
                        '&:hover': {
                          backgroundColor: 'primary.main',
                          color: '#ffffff',
                          transform: 'scale(1.1)',
                        }
                      }}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete Post">
                    <IconButton 
                      onClick={() => handleDelete(p.postId)}
                      size="small"
                      sx={{
                        color: 'error.main',
                        backgroundColor: 'rgba(239, 68, 68, 0.06)',
                        border: '1px solid rgba(239, 68, 68, 0.1)',
                        '&:hover': {
                          backgroundColor: 'error.main',
                          color: '#ffffff',
                          transform: 'scale(1.1)',
                        }
                      }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>

                {/* Job Title */}
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    fontFamily: '"Poppins", sans-serif',
                    color: 'text.primary',
                    pr: 10, // Avoid overlapping title with actions
                    mb: 1,
                  }}
                >
                  {p.postProfile}
                </Typography>

                {/* Remote / Fulltime Tag placeholder to look premium */}
                <Box sx={{ mb: 2 }}>
                  <Chip 
                    label="Remote" 
                    size="small"
                    sx={{ 
                      backgroundColor: 'rgba(6, 182, 212, 0.08)', 
                      color: 'secondary.dark',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      mr: 1,
                      border: '1px solid rgba(6, 182, 212, 0.15)'
                    }} 
                  />
                  <Chip 
                    label="Full-Time" 
                    size="small"
                    sx={{ 
                      backgroundColor: 'rgba(99, 102, 241, 0.08)', 
                      color: 'primary.dark',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      border: '1px solid rgba(99, 102, 241, 0.15)'
                    }} 
                  />
                </Box>

                {/* Job Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    fontFamily: '"Inter", sans-serif',
                    lineHeight: 1.6,
                    mb: 3,
                    flexGrow: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {p.postDesc}
                </Typography>

                {/* Experience Detail */}
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
                  <BusinessCenterIcon sx={{ color: 'text.secondary', fontSize: '1.2rem' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontFamily: '"Nunito", sans-serif' }}>
                    Required Experience:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Nunito", sans-serif' }}>
                    {p.reqExperience} {p.reqExperience === 1 ? 'year' : 'years'}+
                  </Typography>
                </Stack>

                {/* Skill Chips */}
                <Box>
                  <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 1 }}>
                    <CodeIcon sx={{ color: 'text.secondary', fontSize: '1.2rem' }} />
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontFamily: '"Nunito", sans-serif' }}>
                      Key Skills:
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap sx={{ gap: 0.8 }}>
                    {p.postTechStack.map((s, i) => (
                      <Chip
                        key={i}
                        label={s}
                        size="small"
                        sx={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          backgroundColor: 'rgba(99, 102, 241, 0.05)',
                          border: '1px solid rgba(99, 102, 241, 0.1)',
                          color: 'primary.main',
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box 
          className="fade-in" 
          sx={{ 
            textAlign: 'center', 
            py: 8, 
            mt: 4, 
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
            borderRadius: '24px',
            border: '1px dashed rgba(99, 102, 241, 0.2)',
            maxWidth: '600px',
            mx: 'auto'
          }}
        >
          <Typography variant="h5" color="text.primary" gutterBottom sx={{ fontWeight: 700, fontFamily: '"Poppins", sans-serif' }}>
            No Matching Job Openings
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, px: 4, fontFamily: '"Inter", sans-serif' }}>
            We couldn't find any job positions matches for "{query}". Try checking your keywords or exploring related skill categories above.
          </Typography>
          <Button 
            variant="contained" 
            onClick={() => setQuery("")}
            sx={{ borderRadius: '24px', px: 4, py: 1 }}
          >
            Clear Filters
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default AllPosts;