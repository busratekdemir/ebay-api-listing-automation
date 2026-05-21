const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const logRoutes = require("./routes/logRoutes");
const ebayRoutes = require("./routes/ebayRoutes");

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend çalışıyor. /health adresini kontrol edebilirsin.");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "eBay API Listing Automation backend is running",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/products", productRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/ebay", ebayRoutes);

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("Server error:", error);
});