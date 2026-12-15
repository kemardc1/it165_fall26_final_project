
// Maintenance Management System
// Student: Kemar Chung
// IT165 Final Project
// Backend API

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Schema
const maintenanceSchema = new mongoose.Schema(
    {
        equipment: {
            type: String,
            required: true,
            trim: true
        },
        problem: {
            type: String,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Completed"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

maintenanceSchema.set("toJSON", {
    transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
    }
});

const Maintenance = mongoose.model(
    "Maintenance",
    maintenanceSchema
);

// Home route
app.get("/", (req, res) => {
    res.send("Maintenance Management System API");
});

// API connection test
app.get("/api/status", (req, res) => {
    res.json({
        message: "Frontend and backend connected successfully!",
        status: "SUCCESS",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// GET: Retrieve all maintenance records
app.get("/api/maintenance", async (req, res) => {
    try {
        const records = await Maintenance.find()
            .sort({ createdAt: -1 });

        res.json(records);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve records"
        });
    }
});

// POST: Create a maintenance record
app.post("/api/maintenance", async (req, res) => {
    try {
        const record = await Maintenance.create({
            equipment: req.body.equipment,
            problem: req.body.problem,
            status: req.body.status
        });

        res.status(201).json(record);
    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500)
            .json({
                message: error.name === "ValidationError"
                    ? "Enter valid maintenance information"
                    : "Unable to create record"
            });
    }
});

// PUT: Update a maintenance record
app.put("/api/maintenance/:id", async (req, res) => {
    try {
        const record = await Maintenance.findByIdAndUpdate(
            req.params.id,
            {
                equipment: req.body.equipment,
                problem: req.body.problem,
                status: req.body.status
            },
            { new: true, runValidators: true }
        );

        if (!record) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.json(record);
    } catch (error) {
        res.status(
            ["ValidationError", "CastError"].includes(error.name)
                ? 400 : 500
        ).json({
            message: "Unable to update record"
        });
    }
});

// DELETE: Remove a maintenance record
app.delete("/api/maintenance/:id", async (req, res) => {
    try {
        const record = await Maintenance.findByIdAndDelete(
            req.params.id
        );

        if (!record) {
            return res.status(404).json({
                message: "Record not found"
            });
        }

        res.json({
            message: "Record deleted successfully"
        });
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500)
            .json({
                message: "Unable to delete record"
            });
    }
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.name);
        process.exit(1);
    });
