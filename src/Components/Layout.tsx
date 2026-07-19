import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface LayoutProps {
  title: string;
  children: React.ReactNode;
}

const Layout = ({ title, children }: LayoutProps) => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617 0%, #0F172A 100%)",
      }}
    >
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
          onClick={() => navigate("/dashboard")}
          sx={{
            color: "white",
            borderColor: "#374151",
          }}
        >
          Dashboard
        </Button>
      </Box>

      <Box sx={{ p: 5 }}>
        <Typography
          variant="h3"
          sx={{
            color: "white",
            mb: 4,
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>

        {children}
      </Box>
    </Box>
  );
};

export default Layout;
