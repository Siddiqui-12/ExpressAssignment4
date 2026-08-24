const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Assignment 4 API is working!" });
});

app.post("/users", (req, res) => {
    res.status(201).json({
        message: "User API working",
        data: req.body
    });
});

app.post("/products", (req, res) => {
    res.status(201).json({
        message: "Product API working",
        data: req.body
    });
});

app.post("/categories", (req, res) => {
    res.status(201).json({
        message: "Category API working",
        data: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
