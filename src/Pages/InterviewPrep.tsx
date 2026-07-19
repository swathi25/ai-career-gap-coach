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

const InterviewPrep = () => {
  const { careerData } = useCareer();
  const navigate = useNavigate();
  if (!careerData.targetRole) {
    return <ProtectedPage />;
  }
  const questions = [
    `Tell me about your experience as a ${careerData.previousRole}`,
    `Why do you want to become a ${careerData.targetRole}?`,
    `How did you utilize your career gap?`,
    `What skills did you improve during your break?`,
    `Why should we hire you?`,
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
          🎤 Interview Preparation
        </Typography>

        {questions.map((question) => (
          <Card
            key={question}
            sx={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: 4,
              mb: 3,
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  color: "white",
                  fontSize: "1.1rem",
                }}
              >
                {question}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Container>
    </Box>
  );
};

export default InterviewPrep;
