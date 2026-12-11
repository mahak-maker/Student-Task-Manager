
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());


// GET: Get all tasks

app.get("/api/tasks", async (req, res) => {

    try {

        const tasks = await Task.find();

        res.json(tasks);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// POST: Create a new task

app.post("/api/tasks", async (req, res) => {

    try {

        const newTask = await Task.create({

            title: req.body.title,

            subject: req.body.subject,

            deadline: req.body.deadline

        });

        res.status(201).json(newTask);

    }
    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// PUT: Update task

app.put("/api/tasks/:id", async (req, res) => {

    try {

        const updatedTask = await Task.findByIdAndUpdate(

            req.params.id,

            { completed: req.body.completed },

            { new: true, runValidators: true }

        );

        if (!updatedTask) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        res.json(updatedTask);

    }
    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// DELETE: Delete task

app.delete("/api/tasks/:id", async (req, res) => {

    try {

        const deletedTask = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTask) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        res.json({
            message: "Task deleted successfully"
        });

    }
    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// Connect database first, then start server

const startServer = async () => {

    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {

        console.log(`Server running on port ${PORT}`);

    });

};

startServer();
