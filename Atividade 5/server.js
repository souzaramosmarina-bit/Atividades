const express = require("express");
const app = express();

const feedbackRoutes = require("./routes/feedbackRoutes");

app.use(express.urlencoded({ extended: true }));

app.use("/", feedbackRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});