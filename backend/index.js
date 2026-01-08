import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173"
}))

app.get("/api/health", (req, res) => {
  res.json({ status: "OK Bhai!! Sab badhiya hai" });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
