
// Maintenance Management System
// IT165 Final Project
// Backend API

const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Maintenance Management System API");
});

// API connection test
app.get("/api/status", (req, res) => {
    res.json({
        message: "Frontend and backend connected successfully!",
        status: "SUCCESS"
    });
});

// Sample maintenance records
app.get("/api/maintenance", (req, res) => {
    res.json([
        {
            id: 1,
            equipment: "Conveyor 01",
            problem: "Motor overheating",
            status: "Pending"
        },
        {
            id: 2,
            equipment: "Packaging Machine",
            problem: "Sensor failure",
            status: "Completed"
        },
        {
            id: 3,
            equipment: "Conveyor 03",
            problem: "Belt alignment",
            status: "In Progress"
        }
    ]);
});

// Start the backend server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
