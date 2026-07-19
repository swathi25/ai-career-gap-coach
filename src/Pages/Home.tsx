import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#0F172A",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="md">
        <Card
          sx={{
            backgroundColor: "#1E293B",
            color: "white",
            borderRadius: 4,
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                textAlign: "center",
              }}
              gutterBottom
            >
              🚀 AI Career Gap Coach
            </Typography>

            <Typography
              sx={{
                color: "#CBD5E1",
                mb: 4,
                textAlign: "center",
              }}
            >
              Turn your career gap into a confident career comeback.
            </Typography>

            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#6366F1",
                py: 1.5,
              }}
              onClick={() => navigate("/career-form")}
            >
              Get Started
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Home;
