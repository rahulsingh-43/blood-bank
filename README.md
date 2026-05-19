# BloodLine - Blood Bank Management System
## Startup Guide

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017)

---

### Start All Services

**Terminal 1 — Backend (Port 5000):**
```bash
cd backend
npm run dev
```
> Auto-seeds: Admin (9999999999 / admin123) + 6 hospitals with blood inventory

**Terminal 2 — Frontend User App (Port 5173):**
```bash
cd frontend
npm run dev
```
→ http://localhost:5173

**Terminal 3 — Admin Panel (Port 5174):**
```bash
cd admin-panel
npm run dev
```
→ http://localhost:5174

---

### Default Admin Credentials
| Field    | Value        |
|----------|--------------|
| Mobile   | 9999999999   |
| Password | admin123     |

---

### Features
- **User App:** Register/Login → Dashboard with district blood summary → Need Blood request → Donate Blood scheduling → Hospital listings with inventory → Hindi/English switch
- **Admin Panel:** Stats dashboard → Hospital CRUD → Inline inventory editing → Blood request approval → Donation status management → User management
