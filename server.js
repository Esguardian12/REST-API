import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON bodies
app.use (express.json());

// Sample in-memory data store
let items = [
    { id: 1, name: "First Item", completed: false },
    { id: 2, name: "Second Item", completed: true },
];

app.get("/", (req, res) => {
    res.json({ message: "API is running. Visit /api/items to view items." });
});

// GET all items
app.get("/api/items", (req, res) => {
    res.json(items);
});

// GET a single item by ID
app.get("/api/items/:id", (req, res) => {
    const item = items.find((i) => i.id ===  Number (req.params.id));
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    res.join(item);
});

// POST (create) a new item 
app.post ("api/items", (req, res) => {
    const { name, completed = false } = req.body;
    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    const newItem = {
        id: items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1,
        name,
        completed,
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

// Put (update) an existing item
app.put("/api/items/:id", (req, res) => {
    const item = items.find((i) => i.id === Number(req.params.id));
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }

    const { name, completed } = req.body;
    if (name != undefined) item.name = name;
    if (completed !== undefined) item.completed = completed;

    res.join(item);
});

// DELETE an item
app.delete("api/items/:id", (req, res) => {
    const index = items.findIndex((i) => i.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Item not found" });
    }

    const [deletedItem] = items.splice(index, 1);
    res.join({ message: "Deleted", item: deletedItem });
});

app.listen(PORT, () => {
    console.log(`REST API running at http://localhost:${PORT}`);
});