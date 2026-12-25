require("dotenv").config({ override: true });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors({ origin: process.env.ORIGIN.split(",") }));
app.use(express.json());
app.get("/health", (req, res) => res.json({ status: "ok" }));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT, err => {
  if (err) return console.error(err.message);
  console.log("Server and DB ready");
}))

app.use("/api/auth", require("./routes/register"));
app.use("/api/auth", require("./routes/login"));
app.use("/api/auth", require("./routes/reset"));
app.use("/api", require("./routes/profile"));
app.use(express.static("public"));