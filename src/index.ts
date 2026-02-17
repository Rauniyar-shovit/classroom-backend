import express from "express";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.get("/", (req, res) => {
  console.log("Requested URL:", req.originalUrl);
  res.send("Hello from Classroom backend");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
