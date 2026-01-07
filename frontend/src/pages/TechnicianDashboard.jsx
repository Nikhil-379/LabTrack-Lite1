import { useEffect, useState } from "react";

export default function TechnicianDashboard({ setRole }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    const technicianTickets = storedTickets.filter(
      t => t.assignedTo === "Technician" && t.status !== "Closed"
    );
    setTickets(technicianTickets);
  };

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
  };

  const closeTicket = (ticketId) => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];

    const updatedTickets = storedTickets.map(t =>
      t.id === ticketId
        ? { ...t, status: "Closed" }
        : t
    );

    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
    loadTickets();
  };

  return (
    <div className="container">

      {/* DASHBOARD TITLE */}
      <div className="dashboard-title-box header">
        <h2>Technician Dashboard</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* ASSIGNED TICKETS */}
      <div className="section-box">
        <h3>Assigned Tickets</h3>

        {tickets.length === 0 && <p>No pending tickets</p>}

        <div className="ticket-grid">
          {tickets.map(t => (
            <div className="ticket-box" key={t.id}>
              <b>{t.title}</b>

              <div className="ticket-meta">
                Status:
                <span className="status-assigned"> {t.status}</span>
              </div>

              <div className="ticket-meta">
                Description: {t.description}
              </div>

              <div className="button-group">
                <button onClick={() => closeTicket(t.id)}>
                  Clear / Close Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
