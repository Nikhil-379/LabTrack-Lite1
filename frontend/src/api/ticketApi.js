import api from "./axios";

export const createTicket = async (ticket) => {
  const res = await api.post("/tickets", ticket);
  return res.data;
};

export const getMyTickets = async () => {
  const res = await api.get("/tickets/my");
  return res.data;
};

export const getAllTickets = async () => {
  const res = await api.get("/tickets");
  return res.data;
};

export const assignTicket = async (ticketId, userId) => {
  const res = await api.put(`/tickets/${ticketId}/assign`, {
    userId: Number(userId)
  });
  return res.data;
};

export const getAssignedTickets = async () => {
  const res = await api.get("/tickets/assigned");
  return res.data;
};

export const updateTicketStatus = async (ticketId, status) => {
  const res = await api.put(`/tickets/${ticketId}/status`, {
    status
  });
  return res.data;
};
