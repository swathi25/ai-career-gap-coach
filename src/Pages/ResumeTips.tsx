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

const ResumeTips = () => {
  const { careerData } = useCareer();
  const navigate = useNavigate();
  if (!careerData.targetRole) {
    return <ProtectedPage />;
  }
  const tips = [
    `Highlight your ${careerData.experience} years of experience.`,
    `Mention projects related to ${careerData.targetRole}.`,
    `Showcase skills such as ${careerData.currentSkills}.`,
    `Explain your career gap confidently.`,
    `Add measurable achievements wherever possible.`,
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
            mb: 5,
          }}
        >
          📄 Resume Tips
        </Typography>

        <Card
          sx={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
            borderRadius: 4,
          }}
        >
          <CardContent>
            {tips.map((tip) => (
              <Typography
                key={tip}
                sx={{
                  color: "white",
                  mb: 2,
                }}
              >
                ✓ {tip}
              </Typography>
            ))}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default ResumeTips;
