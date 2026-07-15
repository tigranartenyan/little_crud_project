const express = require('express');

const app = express();

const authRouter = require("./routes/auth");
const studentsRouter = require("./routes/students");

app.use(express.json());

app.use("/auth", authRouter);
app.use("/students", studentsRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});