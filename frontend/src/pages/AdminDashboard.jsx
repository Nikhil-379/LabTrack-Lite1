import { useEffect, useState } from "react";

export default function AdminDashboard({ setRole }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(storedTickets);
  };

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
  };

  const assignTicket = (ticketId, role) => {
    const updatedTickets = tickets.map(t =>
      t.id === ticketId
        ? { ...t, assignedTo: role, status: "Assigned" }
        : t
    );

    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
  };

  const activeTickets = tickets.filter(t => t.status !== "Closed");
  const historyTickets = tickets.filter(t => t.status === "Closed");

  return (
    <div className="container">

      {/* DASHBOARD TITLE BOX */}
      <div className="dashboard-title-box header">
        <h2>Admin Dashboard</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* ACTIVE TICKETS BOX */}
      <div className="section-box">
        <h3>Active Tickets</h3>

        {activeTickets.length === 0 && <p>No active tickets</p>}

        <div className="ticket-grid">
          {activeTickets.map(t => (
            <div className="ticket-box" key={t.id}>
              <b>{t.title}</b>

              <div className="ticket-meta">
                Status:
                <span className="status-assigned"> {t.status}</span>
              </div>

              <div className="ticket-meta">
                Assigned To: {t.assignedTo}
              </div>

              <div className="button-group">
                <button onClick={() => assignTicket(t.id, "Engineer")}>
                  Assign to Engineer
                </button>
                <button onClick={() => assignTicket(t.id, "Technician")}>
                  Assign to Technician
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HISTORY BOX */}
      <div className="section-box">
        <h3>Ticket History</h3>

        {historyTickets.length === 0 && <p>No completed tickets</p>}

        {historyTickets.map(t => (
          <div className="history-box" key={t.id}>
            <b>{t.title}</b> — Closed <br />
            Assigned To: {t.assignedTo}
          </div>
        ))}
      </div>

    </div>
  );
}
