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

const LearningRoadmap = () => {
  const { careerData } = useCareer();
  const navigate = useNavigate();
  if (!careerData.targetRole) {
    return <ProtectedPage />;
  }
  const roadmapData = [
    {
      month: "Month 1",
      topics: [
        `${careerData.targetRole} Fundamentals`,
        "JavaScript Revision",
        "Problem Solving",
      ],
    },
    {
      month: "Month 2",
      topics: ["TypeScript", "Advanced React", "API Integration"],
    },
    {
      month: "Month 3",
      topics: ["Portfolio Projects", "GitHub Improvements", "Resume Building"],
    },
    {
      month: "Month 4",
      topics: ["Mock Interviews", "Job Applications", "LinkedIn Optimization"],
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
          🛣 Learning Roadmap
        </Typography>

        <Typography
          sx={{
            color: "#94A3B8",
            textAlign: "center",
            mb: 5,
          }}
        >
          Personalized roadmap to restart your career.
        </Typography>

        {roadmapData.map((item) => (
          <Card
            key={item.month}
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
                  mb: 2,
                }}
              >
                {item.month}
              </Typography>

              {item.topics.map((topic) => (
                <Typography
                  key={topic}
                  sx={{
                    color: "white",
                    mb: 1,
                  }}
                >
                  • {topic}
                </Typography>
              ))}
            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
};

export default LearningRoadmap;
