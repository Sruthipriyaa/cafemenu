import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CardMedia,
  LinearProgress,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Paper,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function Order() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(location.state?.cart || []);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderId, setOrderId] = useState(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [orderStage, setOrderStage] = useState(0);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleDelete = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    if (!customer.name || !customer.phone || !customer.address)
      return alert("Please fill in your details.");

    try {
      const res = await axios.post("https://cafemenu-backend-v5m1.onrender.com/api/order"
, {
        items: cart,
        customer,
        paymentMethod,
        totalAmount,
      });
      setOrderId(res.data.orderId || Math.floor(Math.random() * 100000));
      setOpenConfirm(true);
      setOrderStage(0);

      // Simulate live tracking
      setTimeout(() => setOrderStage(1), 3000);
      setTimeout(() => setOrderStage(2), 6000);
      setTimeout(() => setOrderStage(3), 9000);
    } catch (err) {
      console.log(err);
      alert("Something went wrong while placing your order.");
    }
  };

  const handleClose = () => {
    setOpenConfirm(false);
    navigate("/menu");
  };

  const steps = ["Order Placed", "Preparing", "Out for Delivery", "Delivered"];

  return (
    <Box sx={{ p: 4, backgroundColor: "#fafafa", minHeight: "100vh" }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ mb: 3 }}>
        🍽️ Checkout & Place Your Order
      </Typography>

      {cart.length === 0 ? (
        <Typography align="center" sx={{ mt: 5, color: "gray" }}>
          Your cart is empty. Go back and add some delicious items!
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {/* Left side – Cart Items */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
              <Typography variant="h6" gutterBottom color="primary">
                Your Items
              </Typography>
              <Grid container spacing={2}>
                {cart.map((item) => (
                  <Grid item xs={12} key={item.id}>
                    <Card
                      sx={{
                        display: "flex",
                        borderRadius: 2,
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 1,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        {item.image && (
                          <CardMedia
                            component="img"
                            sx={{
                              width: 100,
                              height: 100,
                              borderRadius: 2,
                              objectFit: "cover",
                              mr: 2,
                            }}
                            image={item.image}
                            alt={item.name}
                          />
                        )}
                        <Box>
                          <Typography variant="h6">{item.name}</Typography>
                          <Typography color="text.secondary">
                            ₹{item.price} × {item.quantity}
                          </Typography>
                          <Typography fontWeight="bold">
                            ₹{item.price * item.quantity}
                          </Typography>
                        </Box>
                      </Box>

                      <Tooltip title="Remove Item">
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(item.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Customer Details */}
            <Paper sx={{ p: 3, mt: 3, borderRadius: 3, boxShadow: 3 }}>
              <Typography variant="h6" gutterBottom color="primary">
                Delivery Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="Name"
                    name="name"
                    value={customer.name}
                    onChange={handleChange}
                    fullWidth
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="Phone"
                    name="phone"
                    value={customer.phone}
                    onChange={handleChange}
                    fullWidth
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    label="Address"
                    name="address"
                    value={customer.address}
                    onChange={handleChange}
                    fullWidth
                    required
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* Payment Method */}
            <Paper sx={{ p: 3, mt: 3, borderRadius: 3, boxShadow: 3 }}>
              <Typography variant="h6" gutterBottom color="primary">
                Payment Method
              </Typography>
              <RadioGroup
                row
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <FormControlLabel
                  value="COD"
                  control={<Radio />}
                  label="Cash on Delivery"
                />
                <FormControlLabel value="UPI" control={<Radio />} label="UPI" />
                <FormControlLabel
                  value="Card"
                  control={<Radio />}
                  label="Card Payment"
                />
              </RadioGroup>
            </Paper>
          </Grid>

          {/* Right side – Order Summary */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
              <Typography variant="h6" gutterBottom color="primary">
                Order Summary
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {cart.map((item) => (
                <Box
                  key={item.id}
                  display="flex"
                  justifyContent="space-between"
                  sx={{ mb: 1 }}
                >
                  <Typography>{item.name}</Typography>
                  <Typography>₹{item.price * item.quantity}</Typography>
                </Box>
              ))}
              <Divider sx={{ my: 1 }} />
              <Typography
                variant="h6"
                sx={{ color: "green", fontWeight: "bold", mb: 1 }}
              >
                Total: ₹{totalAmount}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Ordered on: {new Date().toLocaleString()}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 3, width: "100%" }}
                onClick={placeOrder}
              >
                Place Order
              </Button>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Confirmation Modal */}
      <Dialog open={openConfirm} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle align="center" sx={{ fontWeight: "bold" }}>
          🎉 Order Confirmed!
        </DialogTitle>
        <DialogContent>
          <Typography align="center" gutterBottom>
            Thank you, <b>{customer.name}</b>! Your order is on its way 🚴‍♂️
          </Typography>
          <Typography align="center" gutterBottom>
            Order ID: <b>{orderId}</b>
          </Typography>

          <Box sx={{ width: "100%", mt: 3 }}>
            <Stepper activeStep={orderStage} alternativeLabel>
              {["Order Placed", "Preparing", "Out for Delivery", "Delivered"].map(
                (label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                )
              )}
            </Stepper>

            <LinearProgress
              variant="determinate"
              value={(orderStage / 3) * 100}
              sx={{ mt: 3 }}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            onClick={handleClose}
            variant="contained"
            color="success"
            sx={{ borderRadius: 2 }}
          >
            Back to Menu
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Order;

