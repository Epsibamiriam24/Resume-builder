# Resume Screening Platform

A full-stack web application for managing and screening candidate resumes. Built with React (Vite), Node.js (Express), and MongoDB.

## 🚀 Features

- **Create**: Submit new resumes with candidate information (name, email, skills, experience, education)
- **Read**: View all submitted resumes in a clean, organized list
- **Delete**: Remove resumes from the database
- **Real-time Updates**: Instant UI updates after CRUD operations
- **Responsive Design**: Works on desktop and mobile devices
- **Status Tracking**: Track resume status (pending, shortlisted, rejected)

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB Atlas Account** (Free tier available) - [Sign up here](https://www.mongodb.com/cloud/atlas/register)
- **npm** or **yarn** package manager

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Resume-builder
```

### 2. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and create a free account
2. Create a new cluster (choose the free M0 tier)
3. Click "Connect" on your cluster
4. Add your current IP address to the IP whitelist (or use `0.0.0.0/0` for development)
5. Create a database user with username and password
6. Choose "Connect your application" and copy the connection string
7. Replace `<password>` with your database user password

Your connection string will look like:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/resume-screening?retryWrites=true&w=majority
```

### 3. Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/resume-screening?retryWrites=true&w=majority
PORT=5000
```

Replace the placeholders with your actual MongoDB Atlas credentials.

### 4. Set up the Frontend

```bash
cd ../frontend
npm install
```

## 🚀 Running the Application

### Start the Backend Server

Open a terminal in the `backend` folder:

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start the Frontend Development Server

Open another terminal in the `frontend` folder:

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

## 📁 Project Structure

```
Resume-builder/
├── backend/
│   ├── models/
│   │   └── Resume.js          # MongoDB schema for resumes
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Express server with API routes
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeCard.jsx    # Individual resume display
│   │   │   ├── ResumeForm.jsx    # Form to submit resumes
│   │   │   └── ResumeList.jsx    # List of all resumes
│   │   ├── App.jsx               # Main application component
│   │   ├── index.css             # Global styles
│   │   └── main.jsx              # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/resumes` | Get all resumes |
| GET | `/resumes/:id` | Get single resume by ID |
| POST | `/resumes` | Create new resume |
| PUT | `/resumes/:id` | Update resume |
| DELETE | `/resumes/:id` | Delete resume |

### Example API Requests

**Create Resume (POST /api/resumes):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "skills": "JavaScript, React, Node.js, MongoDB",
  "experience": 3,
  "education": "Bachelor's in Computer Science"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Resume created successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "skills": "JavaScript, React, Node.js, MongoDB",
    "experience": 3,
    "education": "Bachelor's in Computer Science",
    "status": "pending",
    "createdAt": "2025-11-05T...",
    "updatedAt": "2025-11-05T..."
  }
}
```

## 🧪 Testing the Application

1. Open `http://localhost:3000` in your browser
2. Fill out the resume form with test data:
   - Name: John Doe
   - Email: john@example.com
   - Phone: +1234567890
   - Experience: 3 years
   - Skills: JavaScript, React, Node.js
   - Education: Bachelor's in CS
3. Click "Submit Resume"
4. Verify the resume appears in the list below
5. Test the delete functionality by clicking "Delete" on a resume

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🐛 Troubleshooting

### MongoDB Atlas Connection Error
- Verify your connection string in `.env` has the correct username and password
- Check if your IP address is whitelisted in MongoDB Atlas Network Access
- Ensure the database user has proper read/write permissions
- Check for typos in the connection string (especially the password)

### Backend Port Already in Use
- Change the `PORT` value in `.env` to another port (e.g., 5001)
- Update the frontend proxy in `vite.config.js` accordingly

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure proxy is configured in `vite.config.js`

## 🌐 Deployment

This application is ready to deploy on Render (or any other cloud platform).

### Deploy to Render

For detailed step-by-step deployment instructions, see **[RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md)**

Quick summary:
1. Push your code to GitHub
2. Deploy **Backend** as Web Service on Render
3. Deploy **Frontend** as Static Site on Render
4. Update environment variables with deployed URLs

### Environment Variables

**Backend (.env):**
```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.onrender.com
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://your-backend-url.onrender.com
```

## 📝 Future Enhancements

- [ ] User authentication and authorization
- [ ] Resume file upload (PDF/DOC)
- [ ] Advanced search and filtering
- [ ] Email notifications
- [ ] Resume parsing with AI
- [ ] Export resumes to PDF
- [ ] Bulk operations
- [ ] Interview scheduling

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for Web Technology Lab Experiment 8
