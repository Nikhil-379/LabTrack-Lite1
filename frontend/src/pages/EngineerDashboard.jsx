import { useEffect, useState } from "react";

export default function EngineerDashboard({ setRole }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    const engineerTickets = storedTickets.filter(
      t => t.assignedTo === "Engineer" && t.status !== "Closed"
    );
    setTickets(engineerTickets);
  };

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
  };

  return (
    <div className="container">

      {/* DASHBOARD TITLE */}
      <div className="dashboard-title-box header">
        <h2>Engineer Dashboard</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* ASSIGNED TICKETS */}
      <div className="section-box">
        <h3>Assigned Tickets</h3>

        {tickets.length === 0 && <p>No tickets assigned</p>}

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
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
