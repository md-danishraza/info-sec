import { useState } from "react";

function App() {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  // The product details hardcoded on the frontend
  const product = {
    id: "1042",
    name: "Luxury Leather Jacket",
    price: 500.0,
  };

  const handleCheckout = async () => {
    try {
      // Sending the request to our local backend
      const response = await fetch("http://localhost:3001/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // The payload sent to the server.
        body: JSON.stringify({
          item_id: product.id,
          quantity: 1,
          price: product.price, // <-- This is what we will intercept!
        }),
      });

      const data = await response.json();
      setCheckoutMessage(data.message);
    } catch (error) {
      setCheckoutMessage("Error connecting to server.");
    }
  };

  return (
    <div
      style={{ fontFamily: "sans-serif", padding: "40px", maxWidth: "400px" }}
    >
      <h2>Checkout Page</h2>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h3>{product.name}</h3>
        <p>
          <strong>Price:</strong> ${product.price}
        </p>

        <button
          onClick={handleCheckout}
          style={{
            padding: "10px 20px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Buy Now
        </button>
      </div>

      {/* Display the server's response */}
      {checkoutMessage && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#e8f5e9",
            border: "1px solid #4caf50",
          }}
        >
          {checkoutMessage}
        </div>
      )}
    </div>
  );
}

export default App;
