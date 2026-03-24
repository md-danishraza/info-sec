const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // Middleware to parse JSON bodies

// VULNERABLE ENDPOINT: The server trusts the client's price
app.post("/api/checkout", (req, res) => {
  const { item_id, quantity, price } = req.body;

  // In a real app, this would process a credit card.
  // Notice how we use the price straight from the request!
  const orderTotal = price * quantity;

  console.log(
    `[ORDER RECEIVED] Item: ${item_id} | Qty: ${quantity} | Total Charged: $${orderTotal}`
  );

  // Send success response back to the frontend
  res.status(200).json({
    success: true,
    message: `Order successful! Your card was charged $${orderTotal}.`,
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Vulnerable Backend running on http://localhost:${PORT}`);
});
