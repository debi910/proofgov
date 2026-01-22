# ProofGov - Citizen-Verified Grievance Redressal System

> **A transparent, blockchain-like grievance management system where citizens have final authority to accept/reject work completion**

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ ([Download](https://nodejs.org/))
- Git ([Download](https://git-scm.com/))

### Installation & Run (4 Steps)

```bash
# 1️⃣ Clone repository
git clone https://github.com/debi910/proofgov.git
cd proofgov

# 2️⃣ Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 3️⃣ Create backend/.env with Supabase credentials
# (See Setup Instructions below)

# 4️⃣ Run in two separate terminals:
# Terminal 1:
cd backend && npm run start
# Terminal 2:
cd frontend && npm run dev
```

**Access Application**: Open http://localhost:3000 in your browser

---

## 📖 System Overview

### The Problem ProofGov Solves

Citizens filing public grievances (potholes, water leaks, broken lights) have **no way to**:
- ❌ Verify that work was actually done
- ❌ Trust that records won't be secretly changed
- ❌ Appeal if work is incomplete
- ❌ Know who did what and when

### The Solution

ProofGov creates a **transparent, citizen-controlled system** where:

✅ **Citizens submit grievances** with photos and descriptions  
✅ **Workers photograph before/after** and submit evidence  
✅ **Citizens personally verify** work via OTP and accept/reject it  
✅ **Only citizens can close complaints** – no official can override  
✅ **Every action recorded** in immutable POAC (Proof-of-Action Chain)  

**Result**: Complete accountability, citizen empowerment, tamper-proof records.

---

## 👥 Test Credentials

| Role | Email | Phone | Password | OTP |
|------|-------|-------|----------|-----|
| **Citizen** | citizen@proofgov.com | 9876543210 | password123 | 123456 |
| **Block Head** | blockhead@proofgov.com | 9000000003 | password123 | 123456 |
| **Officer** | officer@proofgov.com | 9000000004 | password123 | 123456 |
| **Worker** | worker@proofgov.com | 9000000006 | password123 | 123456 |
| **State Head** | admin@proofgov.com | 8888888888 | password123 | 123456 |

### How to Login:
1. Enter **email** in first field
2. Enter **phone number** in second field  
3. Enter **password** in third field
4. Click **"Continue"**
5. Enter OTP: **123456**
6. Click **"Verify & Login"**

---

## ⭐ Key Features

### 1. **Two-Factor Authentication**
- Email + Phone + Password login
- OTP-based verification
- Secure session management

### 2. **Five Role-Based Dashboards**
| Role | Capabilities |
|------|--------------|
| **Citizen** | File complaints, verify work, accept/reject |
| **Worker** | View tasks, submit evidence, complete work |
| **Officer** | Assign workers, monitor progress |
| **Block Head** | Assign to officers, supervise zone |
| **State Head** | View metrics, monitor all departments |

### 3. **Complaint Lifecycle**
```
Submitted → Assigned → In Progress → Evidence Provided → Citizen Verifies → Closed
```

### 4. **Proof-of-Action Chain (POAC)**
- Immutable record of every action
- Cryptographically linked entries
- Complete audit trail
- Cannot be backdated or altered

### 5. **Evidence Management**
- Citizens upload problem photos
- Workers upload before/after photos
- All photos linked to complaint
- Timestamps and user metadata

### 6. **Responsive Design**
- Works on desktop, tablet, mobile
- Modern UI with TailwindCSS
- Smooth animations
- Accessible components

---

## 🏗️ Architecture

```
┌──────────────────────────┐
│  Frontend (React 18)     │
│  Port 3000               │
│  5 Role-Based Dashboards │
└────────────┬─────────────┘
             │ HTTP
             ↓
┌──────────────────────────┐
│  Backend (Node.js)       │
│  Port 5000               │
│  REST API                │
└────────────┬─────────────┘
             │
             ↓
┌──────────────────────────┐
│  Supabase                │
│  PostgreSQL + Storage    │
└──────────────────────────┘
```

### Technology Stack
- **Frontend**: React 18, React Router v7, Axios, TailwindCSS, Vite
- **Backend**: Node.js, Express 5.2, Multer, Nodemailer
- **Database**: Supabase (PostgreSQL)
- **Cloud**: Supabase Storage for photos

---

## 📁 Project Structure

```
proofgov/
├── backend/
│   ├── src/
│   │   ├── controllers/          # Business logic
│   │   ├── routes/               # API endpoints
│   │   ├── middleware/           # Auth middleware
│   │   ├── services/             # OTP, upload, POAC
│   │   ├── config/               # Database, constants
│   │   └── app.js                # Express setup
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/                  # API clients
│   │   ├── components/           # React components
│   │   ├── contexts/             # State management
│   │   ├── pages/                # Page components
│   │   ├── services/             # Business logic
│   │   ├── styles/               # CSS
│   │   └── utils/                # Helpers
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── SETUP_INSTRUCTIONS.md
```

---

## 🔧 Setup Instructions

### Step 1: Install Prerequisites
- Node.js v16+ from https://nodejs.org/
- Git from https://git-scm.com/

### Step 2: Clone Repository
```bash
git clone https://github.com/debi910/proofgov.git
cd proofgov
```

### Step 3: Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 4: Configure Supabase

1. Create account at https://app.supabase.com
2. Create new project
3. Go to Settings → API
4. Copy Project URL and anon key

Create `backend/.env`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key
PORT=5000
```

### Step 5: Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start
# Output: ProofGov backend running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Output: ➜  Local:   http://localhost:3000/
```

### Step 6: Access Application
Open browser: **http://localhost:3000**

---

## 📖 Usage Guide

### For Citizens
1. **File a Grievance**
   - Select department, describe issue, add location
   - Upload photos (optional)
   - Click "Submit Grievance"

2. **Track Status**
   - View "My Complaints" section
   - See assigned worker/officer
   - Get status updates

3. **Verify Work**
   - Review worker's before/after photos
   - Accept (closes) or Reject (sends back)
   - **Only citizen can close complaint**

### For Workers
1. View assigned tasks
2. Upload before/after photos as evidence
3. Submit work completion

### For Officers
1. View all complaints
2. Assign workers to handle them
3. Monitor progress

### For Block Heads
1. View incoming complaints
2. Assign to officers
3. Supervise workflow

### For State Head/Admin
1. View system metrics
2. Monitor all departments
3. Access all activities

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues
- Verify `.env` has correct credentials
- Check Supabase project is active
- Verify API keys have proper permissions

### CORS Errors
- Ensure backend is running on port 5000
- Check `.env` has correct Supabase URL

---

## ✅ Verification Checklist

- [ ] Node.js v16+ installed
- [ ] Git installed
- [ ] Repository cloned
- [ ] Dependencies installed
- [ ] `.env` file created with Supabase credentials
- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can login with test credentials
- [ ] Can view role-specific dashboard
- [ ] Can submit a complaint
- [ ] Can view complaints in all dashboards
- [ ] No console errors
- [ ] Responsive design works

---

## 🎯 What You Can Test

1. **Two-factor Login** - Email, phone, password + OTP
2. **Role-based Dashboards** - Different views for each role
3. **Complaint Workflow** - Complete grievance lifecycle
4. **Evidence Upload** - Photo submission by citizens & workers
5. **Citizen Verification** - Only citizen can close complaint
6. **POAC Chain** - View immutable action history
7. **Responsive UI** - Works on all devices

---

## 🏆 Key Innovation

**Citizen-Controlled Closure**: Only the citizen who filed the complaint can close it. This ensures:
- ✅ Work quality is verified by the affected person
- ✅ Workers are incentivized to actually complete work
- ✅ No corruption in closure process
- ✅ Complete citizen empowerment

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/verify-otp` | Verify OTP |
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | Get all complaints |
| GET | `/api/complaints/my` | Get citizen's complaints |
| GET | `/api/complaints/:id` | Get complaint details |
| POST | `/api/work` | Submit work evidence |
| GET | `/api/proof/poac/:id` | Get POAC chain |

---

## 📚 Tech Stack

**Frontend:**
- React 18.2
- React Router v7
- Axios
- TailwindCSS 3.3
- Vite 7.3

**Backend:**
- Node.js
- Express 5.2
- Supabase (PostgreSQL)
- Multer (File uploads)
- Nodemailer (Email/OTP)

---

## 📖 Documentation Files

- **README.md** (this file) - Project overview
- **SETUP_INSTRUCTIONS.md** - Detailed setup guide for invigilators

---

## 🎓 Learning Outcomes

Understanding this project teaches:
- Modern web architecture (React + Node.js)
- Authentication & security (OTP, sessions)
- Database design (PostgreSQL)
- Full-stack development
- Civic tech innovation
- Accountability systems

---

## 📞 Support

For issues:
1. Check [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)
2. Review browser console (F12)
3. Check terminal output
4. Verify Supabase credentials

---

## 📜 License

Submitted for hackathon evaluation. All code provided as-is.

---

## 🙏 Acknowledgments

Built with ❤️ using React, Node.js, Supabase, and TailwindCSS

---

**Ready to explore?** Follow the Quick Start section above! 🚀
