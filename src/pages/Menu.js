// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   AppBar, Toolbar, Typography, Button,
//   Box, Grid, Card, CardMedia, CardContent, IconButton
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import RemoveIcon from "@mui/icons-material/Remove";
// import { useNavigate } from "react-router-dom";

// function Menu() {
//   const navigate = useNavigate();
//   const [menuItems, setMenuItems] = useState([]);
//   const [cart, setCart] = useState([]);

//   // Fetch menu from backend
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/menu")
//       .then(res => setMenuItems(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   // Add item to cart
//   const handleAddToCart = (item) => {
//     const existing = cart.find(ci => ci.id === item.id);
//     if (existing) {
//       setCart(cart.map(ci => ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
//     } else {
//       setCart([...cart, { ...item, quantity: 1 }]);
//     }
//   };

//   // Remove item from cart
//   const handleRemoveFromCart = (item) => {
//     const existing = cart.find(ci => ci.id === item.id);
//     if (!existing) return;
//     if (existing.quantity === 1) {
//       setCart(cart.filter(ci => ci.id !== item.id));
//     } else {
//       setCart(cart.map(ci => ci.id === item.id ? { ...ci, quantity: ci.quantity - 1 } : ci));
//     }
//   };

//   // Go to order page
//   const goToOrder = () => {
//     navigate("/order", { state: { cart } });
//   };

//   return (
//     <Box>
//       <AppBar position="static" color="transparent" elevation={0}>
//         <Toolbar>
//           <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold", color: "#6b3e26" }}>
//             ☕ Mini Café
//           </Typography>
//           <Button color="inherit" onClick={() => navigate("/")}>Home</Button>
//           <Button color="inherit" onClick={() => navigate("/menu")}>Menu</Button>
//           <Button color="inherit" onClick={goToOrder}>Cart ({cart.length})</Button>
//         </Toolbar>
//       </AppBar>

//       <Box sx={{ p: 4 }}>
//         <Typography variant="h4" align="center" gutterBottom>Our Menu</Typography>

//         <Grid container spacing={3}>
//           {menuItems.length === 0 ? (
//             <Typography align="center">Loading menu...</Typography>
//           ) : (
//             menuItems.map(item => (
//               <Grid item xs={12} sm={6} md={4} key={item.id}>
//                 <Card>
//                   <CardMedia component="img" height="150" image={item.img} alt={item.name} />
//                   <CardContent>
//                     <Typography variant="h6">{item.name}</Typography>
//                     <Typography variant="body2" color="text.secondary">₹{item.price}</Typography>
//                     <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
//                       <IconButton color="primary" onClick={() => handleRemoveFromCart(item)}><RemoveIcon /></IconButton>
//                       <Typography sx={{ mx: 1 }}>{cart.find(ci => ci.id === item.id)?.quantity || 0}</Typography>
//                       <IconButton color="primary" onClick={() => handleAddToCart(item)}><AddIcon /></IconButton>
//                     </Box>
//                   </CardContent>
//                 </Card>
//               </Grid>
//             ))
//           )}
//         </Grid>
//       </Box>
//     </Box>
//   );
// }

// export default Menu;







import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useNavigate } from "react-router-dom";

function Menu() {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);

  // ✅ Fetch menu from backend
  useEffect(() => {
    axios
      .get("https://cafemenu-backend-v5m1.onrender.com/api/menu")
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.log("Error fetching menu:", err));
  }, []);

  // ✅ Add item to cart
  const handleAddToCart = (item) => {
    const existing = cart.find((ci) => ci.id === item.id);
    if (existing) {
      setCart(
        cart.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // ✅ Remove item from cart
  const handleRemoveFromCart = (item) => {
    const existing = cart.find((ci) => ci.id === item.id);
    if (!existing) return;
    if (existing.quantity === 1) {
      setCart(cart.filter((ci) => ci.id !== item.id));
    } else {
      setCart(
        cart.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity - 1 } : ci
        )
      );
    }
  };

  // ✅ Go to order page
  const goToOrder = () => {
    navigate("/order", { state: { cart } });
  };

  return (
    <Box>
      {/* ======= App Bar ======= */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography
            variant="h5"
            sx={{ flexGrow: 1, fontWeight: "bold", color: "#6b3e26" }}
          >
            ☕ Mini Café
          </Typography>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/menu")}>
            Menu
          </Button>
          <Button color="inherit" onClick={goToOrder}>
            Cart ({cart.length})
          </Button>
        </Toolbar>
      </AppBar>

      {/* ======= Menu Grid ======= */}
      <Box sx={{ p: 4 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ color: "#6b3e26", fontWeight: "bold" }}
        >
          Our Menu
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {menuItems.length === 0 ? (
            <Typography align="center">Loading menu...</Typography>
          ) : (
            menuItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 3,
                    transition: "0.3s",
                    "&:hover": { transform: "scale(1.03)" },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="180"
image={`https://cafemenu-backend-v5m1.onrender.com${item.img}`}
                    alt={item.name}
                    onError={(e) => (e.target.src = "/loading.gif")}
                  />
                  <CardContent>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      ₹{item.price}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mt: 1,
                        justifyContent: "center",
                      }}
                    >
                      <IconButton
                        color="primary"
                        onClick={() => handleRemoveFromCart(item)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 1 }}>
                        {cart.find((ci) => ci.id === item.id)?.quantity || 0}
                      </Typography>
                      <IconButton
                        color="primary"
                        onClick={() => handleAddToCart(item)}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </Box>
    </Box>
  );
}

export default Menu;
