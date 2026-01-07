import { useState, useEffect } from "react";

export default function UserDashboard({ setRole }) {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(stored);
  }, []);

  const logout = () => {
    localStorage.removeItem("role");

    setRole(null);
  };

  const createTicket = () => {
    if (!title || !description) return;

    const newTicket = {
      id: Date.now(),
      title,
      description,
      status: "Open"
    };

    const updatedTickets = [...tickets, newTicket];
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));

    setTitle("");
    setDescription("");
  };

  return (
    <div className="container">
      <div className="header">
        <h2>User Dashboard</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      <h3>Create Ticket</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />
      <button onClick={createTicket}>Create</button>

      <hr />

      <h3>My Tickets</h3>
      {tickets.map(t => (
        <div key={t.id}>
          <b>{t.title}</b> - {t.status}
        </div>
      ))}
    </div>
  );
}
