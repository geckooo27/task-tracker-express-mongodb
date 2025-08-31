const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const users = [
  { username: "admin", password: "admin", role: "admin" },
  { username: "user", password: "user", role: "user" },
];

let tasks = [];
let taskId = 1;

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  res.json({ username: user.username, role: user.role });
});

// Get tasks (NOW handles filter + search properly)
app.get("/tasks", (req, res) => {
  const { status, search } = req.query;
  let result = tasks;

  if (status && status !== "all") {
    result = result.filter((t) => t.status === status);
  }
  if (search && search.trim() !== "") {
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(result);
});

// Create task (Admin -> assigned to ALL users by default)
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const newTask = {
    id: taskId++,
    title,
    description: description || "",
    assignedTo: "all",
    status: "pending",
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  const task = tasks.find((t) => t.id === parseInt(id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  if (title) task.title = title;
  if (description) task.description = description;

  // status flow: pending -> in-progress -> complete
  if (status && ["pending", "in-progress", "complete"].includes(status)) {
    task.status = status;
  }

  res.json(task);
});


// Delete task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex((t) => t.id === parseInt(id));
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
