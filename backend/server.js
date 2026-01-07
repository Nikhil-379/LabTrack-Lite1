const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());


const users = [
  { id: 1, email: "user@test.com", password: "1234", role: "User" },
  { id: 2, email: "admin@test.com", password: "1234", role: "Admin" },
  { id: 3, email: "engineer@test.com", password: "1234", role: "Engineer" },
  { id: 4, email: "tech@test.com", password: "1234", role: "Technician" }
];

let tickets = [];


function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
}

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token, role: user.role });
});

app.post("/api/tickets", authenticate, authorize("User"), (req, res) => {
  const ticket = {
    id: tickets.length + 1,
    title: req.body.title,
    description: req.body.description,
    status: "Open",
    createdBy: req.user.id,
    assignedTo: null
  };
  tickets.push(ticket);
  res.json(ticket);
});

app.get("/api/tickets/my", authenticate, authorize("User"), (req, res) => {
  res.json(tickets.filter(t => t.createdBy === req.user.id));
});

app.get("/api/tickets", authenticate, authorize("Admin"), (req, res) => {
  res.json(tickets);
});

app.put("/api/tickets/:id/assign", authenticate, authorize("Admin"), (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  ticket.assignedTo = req.body.userId;
  ticket.status = "Assigned";
  res.json(ticket);
});

app.get("/api/tickets/assigned", authenticate, authorize("Engineer", "Technician"), (req, res) => {
  res.json(tickets.filter(t => t.assignedTo === req.user.id));
});

app.put("/api/tickets/:id/status", authenticate, authorize("Engineer", "Technician"), (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  ticket.status = req.body.status;
  res.json(ticket);
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
app.get("/", (req, res) => {
  res.send("LabTrack Lite Backend is running");
});
