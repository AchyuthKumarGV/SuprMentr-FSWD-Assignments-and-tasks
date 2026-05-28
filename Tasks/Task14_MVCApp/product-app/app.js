const express = require("express");
const app = express();

const productRoutes = require("./routes/productRoutes");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());

app.use(logger);

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.use("/products", productRoutes);

app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});