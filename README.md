# Smart Task Manager

A modern, full-stack task management application built with TypeScript, featuring real-time collaboration, analytics, and email notifications.

![Smart Task Manager](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Smart+Task+Manager)

## 🚀 Features

### Core Functionality
- **User Authentication** - Secure JWT-based authentication with registration and login
- **Project Management** - Create, organize, and manage multiple projects
- **Task Management** - Full CRUD operations for tasks with status tracking
- **Real-time Updates** - Live task synchronization using Socket.io
- **Email Notifications** - Automated reminders for due tasks and assignments
- **Analytics Dashboard** - Visual charts and statistics for project insights

### Technical Features
- **TypeScript** - Full type safety across frontend and backend
- **Modern UI** - Clean, responsive design with Tailwind CSS
- **Real-time Collaboration** - Live updates when team members make changes
- **Data Visualization** - Interactive charts using Recharts
- **Mobile Responsive** - Optimized for all device sizes
- **Production Ready** - Auto-deployment configurations included

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Socket.io** for real-time communication
- **Nodemailer** for email notifications
- **bcryptjs** for password hashing
- **Express Validator** for input validation

### Frontend
- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Socket.io Client** for real-time updates
- **React Hot Toast** for notifications
- **Lucide React** for icons

### Deployment
- **Render** for backend hosting
- **Vercel** for frontend hosting
- **MongoDB Atlas** for database

## 📁 Project Structure

```
smart-task-manager/
├── backend/                 # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── services/       # Business logic services
│   │   └── server.ts       # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # React + TypeScript SPA
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store and slices
│   │   ├── services/      # API and socket services
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main app component
│   ├── package.json
│   └── vite.config.ts
├── render.yaml             # Render deployment config
├── vercel.json            # Vercel deployment config
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.17.0 (or >= 20.5.0)
- MongoDB (local or Atlas)
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smart-task-manager.git
   cd smart-task-manager
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your MongoDB URI and other settings
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

### Environment Variables

#### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-task-manager
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# Email configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend (Render)

1. **Connect your GitHub repository to Render**
2. **Create a new Web Service**
3. **Configure the service:**
   - Build Command: `cd backend && npm install && npm run build`
   - Start Command: `cd backend && npm start`
   - Root Directory: `backend`
4. **Add environment variables in Render dashboard**
5. **Deploy!**

### Frontend (Vercel)

1. **Connect your GitHub repository to Vercel**
2. **Configure the project:**
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Add environment variables:**
   - `VITE_API_URL`: Your Render backend URL
4. **Deploy!**

### Database (MongoDB Atlas)

1. **Create a MongoDB Atlas account**
2. **Create a new cluster**
3. **Get your connection string**
4. **Add it to your Render environment variables**

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all user projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get project tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks/project/:projectId` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🔧 Development

### Backend Commands
```bash
cd backend
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Frontend Commands
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎯 Features in Detail

### Real-time Collaboration
- Live task updates when team members make changes
- Socket.io integration for instant synchronization
- Project room-based communication

### Analytics Dashboard
- Task completion statistics
- Priority distribution charts
- Project overview with key metrics
- Overdue task tracking

### Email Notifications
- Task assignment notifications
- Due date reminders
- Project updates
- Customizable email templates

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Environment variable security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the amazing frontend framework
- [Express.js](https://expressjs.com/) for the robust backend framework
- [MongoDB](https://www.mongodb.com/) for the flexible database
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Socket.io](https://socket.io/) for real-time communication
- [Recharts](https://recharts.org/) for beautiful data visualization

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

---

**Built with ❤️ using TypeScript, React, and Node.js**
