# Moodabidri TMC - Civic Complaint Portal

A complete end-to-end complaint management web application for **Moodabidri Town Municipal Council**, Dakshina Kannada District - 574227.

## How Complaints Are Distributed

When a citizen submits a complaint, the system automatically routes it to the correct TMC department based on the **complaint category**:

| Category | Department | Contact |
|---|---|---|
| Pothole / Road Damage | Engineering Department | 08258-236236 |
| Drainage / Waterlogging | Engineering Department | 08258-236236 |
| Garbage / Waste | Sanitation Department | 08258-236146 |
| Water Leakage | Water Supply Department | 08258-236236 |
| Streetlight | Electrical Department | 08258-236236 |

All departments are under the Moodabidri TMC office located near Government Hospital, Moodabidri - 574227.

**Online Grievance:** Complaints can also be lodged via the [E-Sweekruthi IPGRS Portal](http://www.moodbidritown.mrc.gov.in) on the official TMC website.

---

## How the Application Works

```
Citizen Registers → Submits Complaint (selects category)
       ↓
Backend auto-routes to department (officeRouter.js)
       ↓
Complaint stored in MongoDB with department details
       ↓
Citizen gets a TMC Complaint ID (e.g. TMC17461234561)
       ↓
Admin logs in → Views all complaints → Updates status
       ↓
Citizen tracks using Complaint ID → Sees live status + timeline
```

### User Roles
- **Citizen** – Register, submit complaints, track by complaint ID
- **Admin** – View all complaints, update status, filter by department/category
- **Worker** – Assigned complaints, mark as resolved

---

## Project Structure

```
project/
├── server.js                  # Express server entry point
├── .env                       # Environment configuration
├── models/
│   ├── Complaint.js           # Complaint schema (with department routing)
│   └── User.js                # User schema with bcrypt password
├── controllers/
│   ├── complaintController.js # Complaint CRUD + routing logic
│   └── authController.js      # Register / Login / GetMe
├── routes/
│   ├── complaintRoutes.js     # All /api/complaints routes
│   └── authRoutes.js          # /api/auth routes
├── middleware/
│   ├── auth.js                # JWT protect + role authorize
│   └── upload.js              # Multer image upload
├── utils/
│   ├── officeRouter.js        # Department routing logic (Moodabidri TMC)
│   ├── complaintHelper.js     # Duplicate detection, priority calc
│   └── jwtToken.js            # JWT token generation
└── public/
    ├── index.html             # Landing page
    ├── login.html             # Login
    ├── register.html          # Register
    ├── submit-complaint.html  # Submit complaint (shows routed dept)
    ├── track-complaint.html   # Track by complaint ID
    └── admin.html             # Admin dashboard
```

---

## Running the Application

```bash
npm install
npm start
```

Open: **http://localhost:3000**

---

## TMC Contact Information

- **Address:** Near Government Hospital, Moodabidri, Dakshina Kannada - 574227
- **Phone:** 08258-236236 / 08258-236146
- **Email:** co.moodbidri@gmail.com
- **Website:** http://www.moodbidritown.mrc.gov.in
