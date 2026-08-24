const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
    res.status(201).json({
        message: "Category created successfully",
        data: req.body
    });
});

module.exports = router;
