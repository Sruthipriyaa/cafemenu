import React from "react";
import { Box, Typography, Container, Grid, Button } from "@mui/material";
import CoffeeIcon from "@mui/icons-material/Coffee";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <Box sx={{ fontFamily: "Poppins, sans-serif" }}>
      {/* Banner Section */}
      <Box
        sx={{
          height: "45vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          px: 2,
        }}
      >
        <Typography
          variant="h3"
          sx={{ fontWeight: "bold", mb: 1, letterSpacing: 1 }}
        >
          About Mini Café
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            maxWidth: "700px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: 1.6,
          }}
        >
          Where every cup tells a story of warmth, aroma, and passion.
        </Typography>
      </Box>

      {/* About Section */}
      <Container sx={{ py: 10 }}>
        <Grid
          container
          spacing={6}
          alignItems="center"
          justifyContent="center"
        >
          {/* Text Section */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#4b2e1e",
                mb: 2,
              }}
            >
              Our Story
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              Mini Café was born from a simple idea — to bring people together
              over a cup of freshly brewed happiness. From our first coffee
              machine to the cozy ambiance we’ve built, everything reflects our
              love for authentic flavors and warm experiences.
              <br />
              <br />
              We believe that every sip should be memorable — crafted with
              care, sourced from the finest beans, and served with a smile.
              Whether you're here for a quick espresso or a slow cappuccino,
              we make every moment worth it.
            </Typography>

            <Button
              variant="contained"
              startIcon={<CoffeeIcon />}
              sx={{
                backgroundColor: "#6b3e26",
                "&:hover": { backgroundColor: "#5a3320" },
                px: 4,
                py: 1.2,
                borderRadius: "25px",
                textTransform: "none",
                fontSize: "1rem",
              }}
              onClick={() => navigate("/menu")}
            >
              Discover Our Menu
            </Button>
          </Grid>

          {/* Image Section */}
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
              alt="Mini Café Interior"
              sx={{
                width: "100%",
                borderRadius: "16px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ backgroundColor: "#f5f5f5", py: 4 }}>
        <Container>
          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
          >
            © {new Date().getFullYear()} Mini Café — Crafted with ❤️ for coffee lovers.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default About;
