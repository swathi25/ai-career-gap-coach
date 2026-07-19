import { useCareer } from "../Context/CareerContext";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const { careerData } = useCareer();
  if (!careerData.targetRole) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #020617 0%, #0F172A 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: "white",
            fontWeight: 600,
          }}
        >
          Please complete Career Details first
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/career-form")}
          sx={{
            background: "linear-gradient(90deg, #6366F1, #8B5CF6)",
            px: 4,
            py: 1.5,
            borderRadius: 3,

            "&:hover": {
              background: "linear-gradient(90deg, #4F46E5, #7C3AED)",
            },
          }}
        >
          Go To Career Form
        </Button>
      </Box>
    );
  }

  const dashboardCards = [
    {
      title: "🎯 What To Focus On",
      description: "Personalized skill recommendations",
      path: "/focus",
    },
    {
      title: "📝 Explain Career Gap",
      description: "Generate confident career gap explanations",
      path: "/career-gap-explanation",
    },
    {
      title: "🛣 Learning Roadmap",
      description: "Step-by-step learning plan",
      path: "/roadmap",
    },
    {
      title: "📄 Resume Tips",
      description: "Improve your resume for recruiters",
      path: "/resume-tips",
    },
    {
      title: "🎤 Interview Preparation",
      description: "Prepare for technical interviews",
      path: "/interview-prep",
    },
  ];
  const calculateScore = () => {
    let score = 40;

    if (careerData.previousRole) score += 10;
    if (careerData.experience) score += 15;
    if (careerData.currentSkills) score += 15;
    if (careerData.targetRole) score += 10;

    const gap = Number(careerData.gapDuration);

    if (gap <= 1) score += 10;
    else if (gap <= 3) score += 5;
    else if (gap <= 5) score += 0;
    else score -= 5;

    return Math.max(0, Math.min(score, 100));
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
          onClick={() => navigate("/career-form")}
          sx={{
            color: "white",
            borderColor: "#374151",
          }}
        >
          Back
        </Button>
      </Box>

      <Container maxWidth="lg">
        <Box sx={{ py: 6 }}>
          <Typography
            variant="h3"
            sx={{
              color: "white",
              fontWeight: 700,
              textAlign: "center",
              mb: 1,
            }}
          >
            Career Analysis Dashboard
          </Typography>

          <Typography
            sx={{
              color: "#94A3B8",
              textAlign: "center",
              mb: 5,
            }}
          >
            Your personalized AI-powered career comeback plan
          </Typography>

          {/* Score Card */}
          <Card
            sx={{
              backgroundColor: "#111827",
              borderRadius: 4,
              border: "1px solid #374151",
              mb: 4,
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  color: "#94A3B8",
                  textAlign: "center",
                }}
              >
                Career Comeback Score
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  textAlign: "center",
                  color: "#8B5CF6",
                  fontWeight: 700,
                }}
              >
                {calculateScore()}%
              </Typography>
            </CardContent>
          </Card>

          {/* Feature Cards */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              justifyContent: "center",
            }}
          >
            {dashboardCards.map((card) => (
              <Card
                key={card.title}
                onClick={() => navigate(card.path)}
                sx={{
                  width: {
                    xs: "100%",
                    md: "45%",
                  },
                  backgroundColor: "#111827",
                  border: "1px solid #374151",
                  borderRadius: 4,
                  cursor: "pointer",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-5px)",
                    borderColor: "#8B5CF6",
                  },
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: "1.1rem",
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#94A3B8",
                      mt: 1,
                    }}
                  >
                    {card.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;
