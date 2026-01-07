# LabTrack Lite – Role-Based Ticket Management System

LabTrack Lite is a lightweight, role-based web application designed to manage lab issues efficiently.  
It enables users to raise issues, admins to assign work, engineers to track progress, and technicians to resolve tickets.

---------------------------------------------------------------------------------------------------------------------------------

##  Problem Statement

In many labs, issue tracking is handled manually, leading to delays, lack of accountability, and poor visibility.  
LabTrack Lite solves this by providing a centralized, role-based ticket management system.

-----------------------------------------------------------------------------------------------------------------------------------

## Features

- Role-Based Access Control (RBAC)
  - User
  - Admin
  - Engineer
  - Technician
- User can raise issues with title and description
- Admin can view all tickets and assign them
- Engineer can mark tickets as **In Progress**
- Technician can **close tickets**
- Admin can view **complete ticket history**
- Clean, box-based UI for better usability

--------------------------------------------------------------------------------------------------------------------------

 User Roles & Responsibilities

### User
- Create issues
- View their submitted issues

### Admin
- View all tickets
- Assign tickets to Engineer or Technician
- View ticket history (closed tickets)

### Engineer
- View assigned tickets
- Update status to **In Progress**

### Technician
- View assigned tickets
- Close tickets after issue resolution

---------------------------------------------------------------------------------------------------------------

##  Tech Stack

- **Frontend:** React.js, HTML5, CSS3, JavaScript
- **State Management:** Browser LocalStorage
- **Styling:** Custom CSS (box-based UI)
- **Tools:** VS Code, Git, GitHub

--------------------------------------------------------------------------------------------------------------

##  Project Structure
LabTrack-Lite/
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ │ ├── Login.jsx
│ │ │ ├── UserDashboard.jsx
│ │ │ ├── AdminDashboard.jsx
│ │ │ ├── EngineerDashboard.jsx
│ │ │ └── TechnicianDashboard.jsx
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ └── index.html

To Run the Project

### Frontend

```bash
cd frontend
npm install
npm run dev
