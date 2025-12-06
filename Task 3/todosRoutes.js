import express from "express";

const router = express.Router();

// In-memory data store
let todos = [];
let nextId = 1;

// --------------------------------------
// GET /todos  → return all todos
// --------------------------------------
router.get("/", (req, res) => {
    res.json(todos);
});

// --------------------------------------
// POST /todos  → create new todo
// --------------------------------------
router.post("/", (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({ message: "Task is required" });
    }

    const newTodo = {
        id: nextId++,
        task,
        completed: false
    };

    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// --------------------------------------
// PUT /todos/:id → update todo
// --------------------------------------
router.put("/:id", (req, res) => {
    const todoId = parseInt(req.params.id);
    const { task, completed } = req.body;

    const todo = todos.find(t => t.id === todoId);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    if (task !== undefined) todo.task = task;
    if (completed !== undefined) todo.completed = completed;

    res.json(todo);
});

// --------------------------------------
// DELETE /todos/:id → delete todo
// --------------------------------------
router.delete("/:id", (req, res) => {
    const todoId = parseInt(req.params.id);

    const index = todos.findIndex(t => t.id === todoId);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todos.splice(index, 1);

    res.json({ message: "Todo deleted" });
});

export default router;
