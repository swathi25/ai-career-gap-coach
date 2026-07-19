import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { useCareer } from "../Context/CareerContext";
import ProtectedPage from "../Components/ProtectedPage";
import { useNavigate } from "react-router-dom";

const Focus = () => {
  const { careerData } = useCareer();
  const navigate = useNavigate();
  if (!careerData.targetRole) {
    return <ProtectedPage />;
  }

  const focusAreas = [
    {
      title: careerData.targetRole || "Frontend Development",
      description: `Focus on skills required for a ${careerData.targetRole} role.`,
    },
    {
      title: "Current Skills Enhancement",
      description: `Strengthen and expand your skills in ${careerData.currentSkills}.`,
    },
    {
      title: "Portfolio Projects",
      description:
        "Build real-world projects to demonstrate your capabilities.",
    },
    {
      title: "Interview Preparation",
      description: "Practice technical and behavioral interview questions.",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617 0%, #0F172A 100%)",
        py: 5,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mb: 3,
          }}
        >
          <Button variant="outlined" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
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
          🎯 What To Focus On
        </Typography>

        <Typography
          sx={{
            color: "#94A3B8",
            textAlign: "center",
            mb: 5,
          }}
        >
          Recommended focus areas for your career comeback.
        </Typography>

        <Typography
          sx={{
            color: "#CBD5E1",
            textAlign: "center",
            mb: 4,
          }}
        >
          Based on your goal of becoming a{" "}
          <strong>{careerData.targetRole}</strong> and your experience as a{" "}
          <strong>{careerData.previousRole}</strong>.
        </Typography>

        {focusAreas.map((area) => (
          <Card
            key={area.title}
            sx={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: 4,
              mb: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{
                  color: "#8B5CF6",
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                {area.title}
              </Typography>

              <Typography sx={{ color: "white" }}>
                {area.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
};

export default Focus;
