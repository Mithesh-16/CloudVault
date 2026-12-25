const express = require("express");
const router = express.Router();

const items = [
    {
        id: 1,
        title: "JavaScript notes",
        type: "note",
        content: "It is a programming language",
        tags: ["study", "javascript"]
    },
    {
        id: 2,
        title: "GitHub",
        type: "link",
        content: "https://github.com",
        tags: ["development", "tools"]
    },
    {
        id: 3,
        title: "Leetcode",
        type: "link",
        content: "https://leetcode.com",
        tags: ["coding", "study"]
    },
    {
        id: 4,
        title: "CodeChef",
        type: "link",
        content: "https://codechef.com",
        tags: ["coding", "practice"]
    },
    {
        id: 5,
        title: "Node.js Notes",
        type: "note",
        content: "Node.js is used in backend development.",
        tags: ["study", "backend"]
    }
];

let nextId = Math.max(...items.map(item => item.id), 0) + 1;


function validateItem(body) {
    if (!body) {
        return "Request body is required";
    }

    if (typeof body.title !== "string" || !body.title.trim()) {
        return "Title is required";
    }

    if (body.title.length >= 100) {
        return "Title must be less than 100 characters";
    }

    if (body.type !== "note" && body.type !== "link") {
        return "Type must be note or link";
    }

    if (body.type === "link") {
        if (typeof body.content !== "string" ||
            !body.content.startsWith("http")) {
            return "Link content must start with http";
        }
    }
if (body.tags !== undefined) {
    if (!Array.isArray(body.tags) ||
        !body.tags.every(tag => typeof tag === "string")) {
        return "Tags must be an array of strings";
    }
}

    return null;
}


router.get("/", (req, res) => {
    const type = req.query.type;
    const tag = req.query.tag;

    let filteredItems = items;

    if (type) {
        filteredItems = filteredItems.filter(
            item => item.type === type
        );
    }

    if (tag) {
        filteredItems = filteredItems.filter(
            item => item.tags.includes(tag)
        );
    }

    res.json(filteredItems);
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    res.json(item);
});


router.post("/", (req, res) => {
    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({
            error: error
        });
    }

    const newItem = {
    id: nextId++,
    title: req.body.title,
    type: req.body.type,
    content: req.body.content,
    tags: req.body.tags || []
};

    items.push(newItem);

    res.status(201).json(newItem);
});


router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    const error = validateItem(req.body);

    if (error) {
        return res.status(400).json({
            error: error
        });
    }

    item.title = req.body.title;
    item.type = req.body.type;
    item.content = req.body.content;
    item.tags = req.body.tags || [];
    res.status(200).json(item);
});


router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    items.splice(index, 1);

    res.status(200).json({
        message: "Item deleted successfully"
    });
});

module.exports = { router, items };