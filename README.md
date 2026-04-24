# ProFree: Student Freelancing Marketplace

ProFree is a full-stack freelancing platform designed specifically for college students. It allows students to showcase their skills, find gigs from clients, and earn money while studying—all in a secure, escrow-protected environment.

## 🚀 Key Features

- **Dual Roles**: Students (Freelancers) & Clients (Job Posters).
- **Escrow System**: Secure payments held until work is approved.
- **Real-time Chat**: Built-in messaging between clients and students.
- **Dynamic Marketplace**: Advanced search and filtering for gigs.
- **Dashboard**: Track project progress, earnings, and active bids.
- **Admin Panel**: Manage users and resolve disputes.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Auth**: JSON Web Tokens (JWT).
- **Communication**: Socket.io for real-time messaging.

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- Cloudinary account (for image uploads)

### 1. Clone the repository
```bash
git clone <repo-url>
cd profree
```

### 2. Setup Backend
```bash
cd server
npm install
```
Create a `.env` file in the `server` folder:
```text
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
```

### 4. Seed Data (Optional)
```bash
cd ../server
node seeder.js
```

### 5. Run the Project
From the root directory:
```bash
# Run backend
cd server
npm run dev

# Run frontend (separate terminal)
cd frontend
npm run dev
```

## 📄 Project Structure

- `/server`: Node/Express backend with Mongoose models and controllers.
- `/frontend`: React/Vite frontend with Tailwind CSS and Framer Motion.
- `/server/seeder.js`: Script to populate initial data.

## 🌐 Deployment

- **Backend**: Deploy to **Render** or **Heroku**.
- **Frontend**: Deploy to **Vercel** or **Netlify**.
- **Database**: Use **MongoDB Atlas**.

---
**Author**: Developed for Final Year B.Tech Project.
