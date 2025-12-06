import express from "express";
import todoRoutes from "./todosRoutes.js";

const app = express();
const PORT = 5002;

// Middleware to parse JSON
app.use(express.json());

// Mount router correctly
app.use("/todos", todoRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on Port: ${PORT}`);
});
