// import React from "react";
// import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <Box sx={{ flexGrow: 1 }}>
//       {/* Navbar */}
//       <AppBar position="static" color="transparent" elevation={0}>
//         <Toolbar>
//           <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold", color: "#6b3e26" }}>
//             ☕ Mini Cafe
//           </Typography>
//           <Button color="inherit" onClick={() => navigate("/")}>Home</Button>
//           <Button color="inherit" onClick={() => navigate("/menu")}>Menu</Button>
//           {/* <Button color="inherit" onClick={() => navigate("/contact")}>contact</Button> */}

//         </Toolbar>
//       </AppBar>

//       {/* Hero Section */}
//       <Box
//         sx={{
//           height: "90vh",
//           backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           color: "white",
//           textAlign: "center",
//           flexDirection: "column",
//         }}
//       >
//         <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
//           Welcome to Mini Café
//         </Typography>
//         <Typography variant="h5" sx={{ maxWidth: "600px", mb: 3 }}>
//           Brewed with love, served with warmth.
//         </Typography>
//         <Button
//           variant="contained"
//           sx={{
//             backgroundColor: "#6b3e26",
//             "&:hover": { backgroundColor: "#5a3320" },
//             px: 4,
//             py: 1.5,
//             borderRadius: "25px",
//             fontSize: "1rem",
//           }}
//           onClick={() => navigate("/menu")}
//         >
//           Explore Menu
//         </Button>
//       </Box>

//       {/* Footer */}
//       <Box sx={{ backgroundColor: "#f5f5f5", py: 3, mt: 5 }}>
//         <Container>
//           <Typography variant="body2" align="center" color="text.secondary">
//             © {new Date().getFullYear()} Mini Café — All rights reserved.
//           </Typography>
//         </Container>
//       </Box>
//     </Box>
//   );
// }

// export default Home;




import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import CoffeeIcon from "@mui/icons-material/Coffee";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";

function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1, fontFamily: "Poppins, sans-serif" }}>
      {/* Navbar */}
      <AppBar
        position="static"
        sx={{
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(6px)",
          color: "#4b2e1e",
          boxShadow: "none",
        }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            sx={{ flexGrow: 1, fontWeight: "bold", color: "#6b3e26" }}
          >
            <CoffeeIcon sx={{ mr: 1, verticalAlign: "middle" }} />
            Mini Café
          </Typography>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/menu")}>
            Menu
          </Button>
          <Button color="inherit" onClick={() => navigate("/about")}>
            About
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          height: "90vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          flexDirection: "column",
          px: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            mb: 2,
            textShadow: "2px 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          Welcome to Mini Café
        </Typography>
        <Typography
          variant="h6"
          sx={{
            maxWidth: "650px",
            mb: 3,
            lineHeight: 1.6,
            textShadow: "1px 1px 8px rgba(0,0,0,0.5)",
          }}
        >
          Experience the aroma, taste, and comfort of handcrafted coffee blends.
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#6b3e26",
            "&:hover": { backgroundColor: "#5a3320" },
            px: 4,
            py: 1.5,
            borderRadius: "25px",
            fontSize: "1rem",
            textTransform: "none",
          }}
          onClick={() => navigate("/menu")}
        >
          Explore Menu
        </Button>
      </Box>

      {/* Footer */}
      <Box sx={{ backgroundColor: "#f5f5f5", py: 4, mt: 6 }}>
        <Container>
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 2, color: "#6b3e26", fontWeight: "bold" }}
          >
            Connect with us
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 3,
              mb: 3,
            }}
          >
            <InstagramIcon sx={{ color: "#6b3e26", cursor: "pointer" }} />
            <FacebookIcon sx={{ color: "#6b3e26", cursor: "pointer" }} />
            <TwitterIcon sx={{ color: "#6b3e26", cursor: "pointer" }} />
          </Box>
          <Typography variant="body2" align="center" color="text.secondary">
            © {new Date().getFullYear()} Mini Café — All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;
