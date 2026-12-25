const express = require("express");
const app = express();

const { router: itemsRouter, items } = require("./routes/items");

const port = 3000;

// Custom logger middleware
function logger(req, res, next) {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.originalUrl}`);
    next();
}

app.use(logger);
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "CloudVault API is running"
    });
});

// Register item routes
app.use("/api/items", itemsRouter);

// Statistics endpoint
app.get("/api/stats", (req, res) => {
    const notes = items.filter(item => item.type === "note").length;
    const links = items.filter(item => item.type === "link").length;

    res.json({
        totalItems: items.length,
        notes: notes,
        links: links
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
});