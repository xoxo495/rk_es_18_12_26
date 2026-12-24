const express = require("express");
const cors = require("cors");
require("dotenv");

const app = express();

const allowOrigins = (process.env.CORS_ORIGIN || "https://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: allowOrigins,
    credentials: true,
  }),
);

app.use(express.json());
app.use((req, res) => {
  res.status(404).json({
    message: "Route tidak ditemukan",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port http://localhost:${PORT}`);
});
