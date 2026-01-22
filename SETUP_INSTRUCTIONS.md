# ProofGov - Complete Setup & Run Instructions

**A Secure, Citizen-Verified Grievance Redressal System with Blockchain-like Proof of Actions**

---

## 🚀 Quick Start (For Invigilators/Judges)

### Prerequisites
Ensure you have the following installed on your system:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)
- **npm** (comes with Node.js)

### Step 1: Clone the Repository
```bash
git clone https://github.com/debi910/proofgov.git
cd proofgov
```

### Step 2: Install Dependencies

**For Backend:**
```bash
cd backend
npm install
```

**For Frontend:**
```bash
cd ../frontend
npm install
```

### Step 3: Set Up Environment Variables

**Backend (.env file):**
```bash
cd backend
# Create .env file with the following content:
```
```
SUPABASE_URL=https://your-supabase-url.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_KEY=your-service-key-here
PORT=5000
```

Get these credentials from [Supabase Dashboard](https://app.supabase.com)

### Step 4: Run the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run start
```
✅ Backend will run on: `http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```
✅ Frontend will run on: `http://localhost:3000`

### Step 5: Access the Application
Open your browser and go to: **http://localhost:3000**

---

## 👥 Test Credentials

Use these credentials to test the system:

| Role | Email | Phone | Password | OTP |
|------|-------|-------|----------|-----|
| **Citizen** | citizen@proofgov.com | 9876543210 | password123 | 123456 |
| **Block Head** | blockhead@proofgov.com | 9000000003 | password123 | 123456 |
| **Officer** | officer@proofgov.com | 9000000004 | password123 | 123456 |
| **Worker** | worker@proofgov.com | 9000000006 | password123 | 123456 |
| **State Head (Admin)** | admin@proofgov.com | 8888888888 | password123 | 123456 |

### How to Login:
1. Enter **email address** in the first field
2. Enter **phone number** in the second field
3. Enter **password** in the third field
4. Click **"Continue"**
5. When prompted, enter OTP: **123456**
6. Click **"Verify & Login"**

---

## 📁 Project Structure

```
proofgov/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Business logic for complaints, auth, etc.
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Authentication middleware
│   │   ├── services/          # OTP, file upload, POAC chain
│   │   ├── config/            # Database & constants
│   │   └── app.js             # Express app setup
│   ├── index.js               # Server entry point
│   ├── package.json
│   └── .env                   # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── api/               # API client functions
│   │   ├── components/        # React components (organized by role)
│   │   ├── contexts/          # State management (Auth, Complaints)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Helper functions
│   │   ├── styles/            # CSS
│   │   ├── App.jsx            # Root component
│   │   └── main.jsx           # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js         # Vite configuration
│
├── README.md                  # Full documentation
└── SETUP_INSTRUCTIONS.md      # This file
```

---

## 🎯 What You Can Test

### 1. **Citizen Dashboard** (Log in as Citizen)
- **File a Grievance**: Submit a complaint with department, description, location, and photos
- **View My Complaints**: See all submitted grievances and their status
- **Track Status**: Monitor complaint progress through different stages

### 2. **Worker Dashboard** (Log in as Worker)
- **View Assigned Tasks**: See complaints assigned to you
- **Upload Evidence**: Take "before" photos of the problem and "after" photos of completion
- **Mark as Done**: Submit evidence showing work completion

### 3. **Officer Dashboard** (Log in as Officer)
- **View All Complaints**: See all grievances in the system
- **Assign to Workers**: Assign complaints to available workers
- **Track Progress**: Monitor worker progress on assigned tasks

### 4. **Block Head Dashboard** (Log in as Block Head)
- **View Incoming Complaints**: See submitted grievances
- **Assign to Officers**: Assign complaints to officers
- **Monitor Officers**: Track officer assignments and progress

### 5. **State Head/Admin Dashboard** (Log in as State Head)
- **System Metrics**: View complaint statistics and progress
- **Department Overview**: See breakdown by department
- **Full System View**: Monitor all roles and activities

---

## 🔐 Key Features to Demonstrate

### 1. **Two-Step Login with OTP**
- Email + Phone + Password authentication
- OTP-based verification for security
- Mock OTP system (always use 123456)

### 2. **Role-Based Access Control**
- Different dashboards for different roles
- Restricted actions based on permissions
- Clean separation of concerns

### 3. **Complaint Workflow**
- Citizen files complaint → Worker handles → Officer supervises → Block Head approves
- Full transparency at each stage
- Real-time status updates

### 4. **Evidence & Documentation**
- Photo uploads for complaints and work completion
- Before/after proof of work
- Complete audit trail

### 5. **Proof-of-Action Chain (POAC)**
- Immutable record of all actions
- Cryptographic linking of records
- Tamper-proof accountability

---

## 🛠️ Troubleshooting

### Port Already in Use
If you see "Port 3000/5000 already in use":
```bash
# Kill the process using the port
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues
1. Verify `.env` file has correct credentials
2. Check Supabase project is active
3. Verify anon key has proper permissions

### Frontend Not Loading
- Ensure backend is running first
- Check browser console for errors (F12)
- Verify API base URL in `frontend/src/api/config.js`

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Frontend (React)                   │
│            (Port 3000 - Vite Dev Server)            │
├─────────────────────────────────────────────────────┤
│  Citizen │ Worker │ Officer │ Block Head │ Admin    │
│ Dashboard │       │         │            │          │
└────────────────────────┬────────────────────────────┘
                         │ HTTP/AXIOS
                         ↓
┌─────────────────────────────────────────────────────┐
│               Backend (Node.js/Express)              │
│           (Port 5000 - REST API Server)             │
├─────────────────────────────────────────────────────┤
│  Auth  │ Complaints │ Workers │ POAC │ Upload     │
│ Routes │  Routes    │ Routes  │Route │ Routes     │
└────────────────────────┬────────────────────────────┘
                         │ (Supabase SDK)
                         ↓
┌─────────────────────────────────────────────────────┐
│          Supabase (PostgreSQL + Storage)            │
│                                                      │
│  Tables: users, complaints, media, poac_chain      │
│  Storage: complaint-photos, evidence-photos        │
└─────────────────────────────────────────────────────┘
```

---

## 💡 Understanding the Workflow

### A Complete Complaint Journey:

**Step 1: Citizen Files Complaint**
```
Citizen Dashboard → File New Grievance
├─ Department: Water
├─ Description: "Water pipe broken on my street"
├─ Location: "123 Main Street, Ranipet"
└─ Photos: Submit evidence (optional)
```

**Step 2: Block Head Reviews**
```
Block Head Dashboard → Incoming Complaints
└─ Views complaint details and photos
└─ Can assign to Officer
```

**Step 3: Officer Assigns Worker**
```
Officer Dashboard → Complaints
└─ Selects complaint
└─ Assigns to specific Worker
```

**Step 4: Worker Completes Work**
```
Worker Dashboard → Assigned Tasks
├─ Views complaint details
├─ Takes "before" photo (if not already provided)
├─ Does the actual work
├─ Takes "after" photo (proof of completion)
└─ Submits evidence
```

**Step 5: Citizen Verifies**
```
Citizen Dashboard → My Complaints → View Details
├─ Reviews worker's before/after photos
├─ Can accept (complaint closes) or reject
└─ Only citizen can close the complaint
```

**Step 6: Complete Audit Trail**
```
POAC Chain Records:
├─ Complaint Created by Citizen
├─ Assigned to Officer
├─ Officer Assigned to Worker
├─ Worker Submitted Evidence
├─ Citizen Verified/Accepted
└─ [All cryptographically linked]
```

---

## 📱 Mobile Responsiveness

The application is **fully responsive** and works on:
- Desktop browsers (1920x1080, 1366x768, etc.)
- Tablet devices (iPad, Android tablets)
- Mobile phones (iPhone, Android)

---

## 🔍 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login with OTP |
| POST | `/api/auth/verify-otp` | Verify OTP and get token |
| POST | `/api/complaints` | Create new complaint |
| GET | `/api/complaints` | Get all complaints |
| GET | `/api/complaints/my` | Get citizen's complaints |
| GET | `/api/complaints/:id` | Get complaint details |
| POST | `/api/work` | Submit work evidence |
| GET | `/api/proof/poac/:complaintId` | Get POAC chain |

---

## 🎓 Learning Resources

### Frontend Technologies Used:
- **React 18.2** - UI Framework
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - Utility-first CSS
- **Vite 7.3** - Build tool

### Backend Technologies Used:
- **Node.js** - Runtime
- **Express 5.2** - Web framework
- **Supabase** - PostgreSQL + Authentication
- **Multer** - File upload handling
- **Nodemailer** - Email service

---

## ✅ Verification Checklist for Invigilators

- [ ] Clone repository successfully
- [ ] Install all dependencies (backend & frontend)
- [ ] Create `.env` file in backend with Supabase credentials
- [ ] Backend starts without errors on port 5000
- [ ] Frontend starts without errors on port 3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Can login with test credentials
- [ ] Can view different dashboards based on role
- [ ] Can submit a complaint (citizen)
- [ ] Can view complaints (all roles)
- [ ] All buttons and navigation work
- [ ] No console errors in browser (F12)
- [ ] Responsive design works on different screen sizes

---

## 📞 Support & Issues

If you encounter any issues:

1. **Check terminal output** for error messages
2. **Verify all prerequisites** are installed
3. **Check .env file** has correct Supabase credentials
4. **Clear browser cache** (Ctrl+Shift+Delete)
5. **Restart both servers** (stop and run again)
6. **Check GitHub issues** for known problems

---

## 📄 License

This project is part of a hackathon submission. All code is provided as-is for demonstration and evaluation purposes.

---

## 🏆 About ProofGov

ProofGov is an innovative solution to increase **transparency, accountability, and citizen empowerment** in government grievance redressal systems. It demonstrates:

- Secure authentication with OTP
- Role-based access control
- Immutable audit trails (POAC)
- Complete citizen control over grievance closure
- Modern web technologies (React, Node.js, PostgreSQL)
- Responsive and user-friendly interface

**Happy Testing!** 🎉
