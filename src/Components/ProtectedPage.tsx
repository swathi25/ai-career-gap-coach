import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useCareer } from "../Context/CareerContext";

const ProtectedPage = () => {
  const navigate = useNavigate();
  const { careerData } = useCareer();

  if (careerData.targetRole) return null;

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
          background: "linear-gradient(90deg,#6366F1,#8B5CF6)",
          px: 4,
        }}
      >
        Go To Career Form
      </Button>
    </Box>
  );
};

export default ProtectedPage;
