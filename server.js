const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Student Management API is running"});
});

app.use("/api/students", studentRoutes);

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});