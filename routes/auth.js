const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const SECRET = "secret";

router.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username !== "admin" || password !== "1234") {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        {
            username
        },
        SECRET,
        {
            expiresIn: "1h"
        }
    );

    res.json({
        token
    });

});

module.exports = router;