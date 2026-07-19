import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import ProtectedPage from "../Components/ProtectedPage";
import { useCareer } from "../Context/CareerContext";

const CareerGapExplanation = () => {
  const navigate = useNavigate();
  const { careerData } = useCareer();
  if (!careerData.targetRole) {
    return <ProtectedPage />;
  }
  const hrVersion = `
I took a ${careerData.gapDuration} year career break due to ${careerData.gapReason}.
During this period, I continued developing my skills in ${careerData.currentSkills}
and stayed engaged with industry trends. I am now excited to return to the workforce
as a ${careerData.targetRole}.
`;

  const interviewVersion = `
My career break was primarily due to ${careerData.gapReason}.
Although I was away from full-time employment, I continued learning and strengthening
my knowledge in ${careerData.currentSkills}. This period helped me grow personally
and professionally, and I am now ready to contribute as a ${careerData.targetRole}.
`;

  const linkedinVersion = `
After taking a career break focused on ${careerData.gapReason}, I continued investing
in my professional growth by improving my skills in ${careerData.currentSkills}.
I am now actively preparing for opportunities as a ${careerData.targetRole}.
`;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617 0%, #0F172A 100%)",
        px: 20,
        py: 4,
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
          📝 Explain Your Career Gap
        </Typography>

        <Typography
          sx={{
            color: "#94A3B8",
            textAlign: "center",
            mb: 5,
          }}
        >
          AI-generated explanations for recruiters, interviews, and LinkedIn.
        </Typography>

        {/* HR Version */}
        <Card
          sx={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
            borderRadius: 4,
            mb: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              sx={{
                color: "#8B5CF6",
                mb: 2,
                fontWeight: 600,
              }}
            >
              HR Version
            </Typography>

            <Typography sx={{ color: "white" }}>{hrVersion}</Typography>
          </CardContent>
        </Card>

        {/* Interview Version */}
        <Card
          sx={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
            borderRadius: 4,
            mb: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              sx={{
                color: "#8B5CF6",
                mb: 2,
                fontWeight: 600,
              }}
            >
              Interview Version
            </Typography>
            <Typography sx={{ color: "white" }}>{interviewVersion}</Typography>
          </CardContent>
        </Card>

        {/* LinkedIn Version */}
        <Card
          sx={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
            borderRadius: 4,
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              sx={{
                color: "#8B5CF6",
                mb: 2,
                fontWeight: 600,
              }}
            >
              LinkedIn Version
            </Typography>

            <Typography sx={{ color: "white" }}>{linkedinVersion}</Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default CareerGapExplanation;
