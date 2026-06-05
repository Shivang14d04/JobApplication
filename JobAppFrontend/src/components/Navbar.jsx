import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Container,
} from "@mui/material";
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <AppBar 
      position="sticky" 
      className="glass-nav"
      sx={{
        top: 0,
        zIndex: 1100,
        backgroundColor: 'rgba(255, 255, 255, 0.75)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.5)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.02)',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: '70px' }}>
          <Stack 
            component={Link} 
            to="/" 
            direction="row" 
            spacing={1.5} 
            alignItems="center"
            sx={{ 
              textDecoration: 'none', 
              color: 'primary.main',
              transition: 'transform 0.2s ease-in-out',
              '&:hover': {
                transform: 'scale(1.02)',
              }
            }}
          >
            <WorkOutlineIcon sx={{ fontSize: '2.2rem', color: 'primary.main' }} />
            <Typography
              variant="h5"
              noWrap
              sx={{
                fontWeight: 800,
                fontFamily: '"Poppins", sans-serif',
                letterSpacing: '-0.5px',
                background: 'linear-gradient(45deg, #6366F1 30%, #06B6D4 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              TalentHub
            </Typography>
          </Stack>

          {isAuthenticated && (
            <Stack direction="row" spacing={1} alignItems="center">
              <Button
                component={Link}
                to="/"
                variant={isActive('/') ? "contained" : "text"}
                color="primary"
                sx={{
                  borderRadius: '20px',
                  fontWeight: 600,
                  px: 3,
                  boxShadow: isActive('/') ? '0 4px 12px rgba(99, 102, 241, 0.2)' : 'none',
                  backgroundColor: isActive('/') ? 'primary.main' : 'transparent',
                  color: isActive('/') ? '#ffffff' : 'text.primary',
                  '&:hover': {
                    backgroundColor: isActive('/') ? 'primary.dark' : 'rgba(99, 102, 241, 0.08)',
                    transform: 'translateY(-1px)',
                  }
                }}
              >
                Home
              </Button>
              <Button
                component={Link}
                to="/create"
                variant={isActive('/create') ? "contained" : "text"}
                color="primary"
                sx={{
                  borderRadius: '20px',
                  fontWeight: 600,
                  px: 3,
                  boxShadow: isActive('/create') ? '0 4px 12px rgba(99, 102, 241, 0.2)' : 'none',
                  backgroundColor: isActive('/create') ? 'primary.main' : 'transparent',
                  color: isActive('/create') ? '#ffffff' : 'text.primary',
                  '&:hover': {
                    backgroundColor: isActive('/create') ? 'primary.dark' : 'rgba(99, 102, 241, 0.08)',
                    transform: 'translateY(-1px)',
                  }
                }}
              >
                Add Job
              </Button>
              <Button
                onClick={onLogout}
                variant="outlined"
                color="primary"
                sx={{
                  borderRadius: '20px',
                  fontWeight: 600,
                  px: 3,
                  border: '1px solid rgba(99, 102, 241, 0.5)',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.08)',
                    transform: 'translateY(-1px)',
                  }
                }}
              >
                Logout
              </Button>
            </Stack>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;