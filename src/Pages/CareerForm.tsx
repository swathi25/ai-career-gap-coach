import { useState } from "react";
import { useCareer } from "../Context/CareerContext";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const CareerForm = () => {
  const navigate = useNavigate();
  const { setCareerData } = useCareer();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    previousRole: "",
    experience: "",
    gapDuration: "",
    gapReason: "",
    targetRole: "",
    currentSkills: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };
  const handleSubmit = () => {
    if (
      !formData.previousRole ||
      !formData.experience ||
      !formData.gapDuration ||
      !formData.gapReason ||
      !formData.targetRole ||
      !formData.currentSkills
    ) {
      setError("Please fill all fields before continuing.");
      return;
    }

    setError("");
    setCareerData(formData);

    navigate("/dashboard");
  };
  const textFieldStyles = {
    mb: 3,

    "& .MuiOutlinedInput-root": {
      color: "white",
      backgroundColor: "#1F2937",
      borderRadius: "12px",

      "& fieldset": {
        borderColor: "#374151",
      },

      "&:hover fieldset": {
        borderColor: "#8B5CF6",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#8B5CF6",
      },
    },

    "& .MuiInputLabel-root": {
      color: "#94A3B8",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#8B5CF6",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617 0%, #0F172A 100%)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          height: "80px",
          borderBottom: "1px solid #1E293B",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 4,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "white",
            fontWeight: 700,
          }}
        >
          ✨ AI Career Gap Coach
        </Typography>

        <Button
          variant="outlined"
          onClick={() => navigate("/")}
          sx={{
            color: "white",
            borderColor: "#374151",
          }}
        >
          Back to Home
        </Button>
      </Box>

      {/* Main Layout */}
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            gap: 5,
            py: 6,
          }}
        >
          {/* Left Panel */}
          <Box
            sx={{
              width: "30%",
              color: "white",
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                color: "white",
              }}
            >
              Your Comeback
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                color: "#8B5CF6",
              }}
            >
              Starts Here
            </Typography>
            <Typography
              sx={{
                mt: 3,
                color: "#94A3B8",
                lineHeight: 1.8,
                fontSize: "1.1rem",
              }}
            >
              Tell us about your journey and let our AI coach create a
              personalized roadmap for restarting your career with confidence.
            </Typography>

            <Box
              sx={{
                mt: 8,
                fontSize: "120px",
                textAlign: "center",
              }}
            >
              🚀
            </Box>
          </Box>

          {/* Right Panel */}
          <Box sx={{ flex: 1 }}>
            <Card
              sx={{
                backgroundColor: "#111827",
                borderRadius: 5,
                border: "1px solid #374151",
                boxShadow: "0px 20px 50px rgba(0,0,0,0.4)",
              }}
            >
              <CardContent
                sx={{
                  p: 5,
                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#6366F1,#8B5CF6)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "0 auto",
                    fontSize: "2rem",
                    mb: 3,
                  }}
                >
                  📋
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: "white",
                    textAlign: "center",
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  Career Details
                </Typography>

                <Typography
                  sx={{
                    color: "#94A3B8",
                    textAlign: "center",
                    mb: 5,
                  }}
                >
                  Provide your details and get a personalized AI comeback
                  roadmap.
                </Typography>

                <TextField
                  fullWidth
                  label="Previous Role"
                  name="previousRole"
                  value={formData.previousRole}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  label="Years of Experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  label="Career Gap Duration (Years)"
                  name="gapDuration"
                  value={formData.gapDuration}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  label="Career Gap Reason"
                  name="gapReason"
                  value={formData.gapReason}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  label="Target Role"
                  name="targetRole"
                  value={formData.targetRole}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />

                <TextField
                  fullWidth
                  label="Current Skills"
                  name="currentSkills"
                  value={formData.currentSkills}
                  onChange={handleChange}
                  autoComplete="off"
                  sx={textFieldStyles}
                />
                {error && (
                  <Typography
                    sx={{
                      color: "#EF4444",
                      mt: 2,
                      textAlign: "center",
                    }}
                  >
                    {error}
                  </Typography>
                )}
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleSubmit}
                  sx={{
                    mt: 2,
                    py: 2,
                    borderRadius: 3,
                    fontSize: "1rem",
                    fontWeight: 700,
                    background: "linear-gradient(90deg,#6366F1,#8B5CF6)",

                    "&:hover": {
                      background: "linear-gradient(90deg,#4F46E5,#7C3AED)",
                    },
                  }}
                >
                  ✨ Generate Guidance
                </Button>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CareerForm;
