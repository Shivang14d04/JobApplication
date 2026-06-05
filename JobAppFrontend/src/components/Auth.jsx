import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Container,
  Stack,
  Tab,
  Tabs,
  InputAdornment,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

const Auth = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      if (isLogin) {
        const response = await axios.post("http://localhost:8080/login", {
          username,
          password,
        });
        if (response.data && response.data !== "Login Failed") {
          localStorage.setItem("token", response.data);
          onLoginSuccess();
        } else {
          setError("Invalid username or password");
        }
      } else {
        await axios.post("http://localhost:8080/register", {
          username,
          password,
        });
        setIsLogin(true);
        setMessage("Account registered successfully! Please log in.");
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      setError("Authentication failed. Ensure the backend is running and details are correct.");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10, mb: 4 }} className="fade-in">
      <Card
        className="glass-card"
        sx={{
          p: 4,
          borderRadius: "24px",
          boxShadow: "0 8px 32px 0 rgba(99, 102, 241, 0.08)",
          border: "1px solid rgba(255, 255, 255, 0.8)",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontFamily: '"Poppins", sans-serif',
              background: "linear-gradient(45deg, #6366F1 30%, #06B6D4 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-1px",
              mb: 1,
            }}
          >
            TalentHub
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            {isLogin ? "Sign in to manage listings" : "Create a recruiter account"}
          </Typography>
        </Box>

        <Tabs
          value={isLogin ? 0 : 1}
          onChange={(e, val) => {
            setIsLogin(val === 0);
            setError("");
            setMessage("");
          }}
          centered
          sx={{
            mb: 4,
            "& .MuiTabs-indicator": {
              height: "3px",
              borderRadius: "3px",
            },
          }}
        >
          <Tab label="Log In" sx={{ fontWeight: 700, fontSize: "0.95rem" }} />
          <Tab label="Register" sx={{ fontWeight: 700, fontSize: "0.95rem" }} />
        </Tabs>

        {error && (
          <Typography color="error" align="center" variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
            {error}
          </Typography>
        )}

        {message && (
          <Typography color="success.main" align="center" variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
            {message}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField
              required
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              required
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              sx={{
                py: 1.5,
                borderRadius: "14px",
                fontSize: "1rem",
                fontWeight: 700,
                boxShadow: "0 8px 24px rgba(99, 102, 241, 0.25)",
                background: "linear-gradient(45deg, #6366F1 30%, #06B6D4 90%)",
                "&:hover": {
                  background: "linear-gradient(45deg, #4F46E5 30%, #0891B2 90%)",
                  boxShadow: "0 12px 30px rgba(99, 102, 241, 0.35)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              {isLogin ? "Sign In" : "Register"}
            </Button>
          </Stack>
        </form>
      </Card>
    </Container>
  );
};

export default Auth;
