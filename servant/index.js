require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routeController = require("./route/routeController");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

app.use("/messages", routeController);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});  