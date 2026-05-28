const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();
const app = express();

// JSON parsing middleware
app.use(express.json());

// Custom middleware (Bonus)
app.use((req, res, next) => {
    console.log(`${req.method} request made to $
    {req.url}`);
    next();
});

// GET /
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, 
        "index.html"));
});

// POST /user
app.post("/user", function(req, res) {
    const { name, email } = req.body;

    //Error Handling
    if (!name || !email) {
        return res.status(400).json({ 
            message: "Name and email are required" 
        });
    }

    res.json({
        message: `Hello, ${name}!`,
    });
});

// GET /user/:id
app.get("/user/:id", function(req, res) {
    res.send("User " + req.params.id + " profile");
});

//PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}
        `);
});
