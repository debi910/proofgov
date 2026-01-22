# ProofGov Backend

Express.js REST API for the ProofGov Complaint Management System.

## Installation

```bash
cd backend
npm install
```

## Environment Setup

Create a `.env` file with:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
EMAIL_USER=your_gmail
EMAIL_PASS=your_app_password
PORT=3000
```

## Running the Server

```bash
npm start
```

The server will start on port 3000.

## API Routes

- `/auth` - Authentication endpoints
- `/complaints` - Complaint management
- `/assignments` - Work assignments
- `/proof` - Proof chain verification
- `/work` - Worker evidence upload
- `/escalations` - Complaint escalation
- `/closures` - Complaint closure
- `/oversight` - Admin oversight

## Database Schema

Uses Supabase PostgreSQL with tables for:
- users
- complaints
- proof_chain
- media
- assignments
- escalations
- closures
