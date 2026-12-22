# SB Works - Freelancing Platform

A full-stack freelancing platform that connects clients with freelancers. Clients can post projects, and freelancers can bid on them. Features real-time chat, project management, and an admin dashboard.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat&logo=socketdotio&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## Features

### For Freelancers
- 🔍 Browse available projects
- 📝 Submit proposals/bids on projects
- 💬 Real-time chat with clients
- 📊 Track current and completed projects
- 💰 View earnings and funds

### For Clients
- ➕ Post new projects with budget and required skills
- 📋 Review freelancer applications
- ✅ Accept or reject proposals
- 💬 Real-time chat with hired freelancers
- 📦 Review and approve project submissions

### For Admin
- 👥 View all users
- 📁 View all projects
- 📄 View all applications

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication
- **React Icons** - Icon library
- **Bootstrap 5** - CSS framework

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **bcrypt** - Password hashing
- **Helmet** - Security headers
- **Morgan** - HTTP logging
- **CORS** - Cross-origin resource sharing

## Project Structure

```
Free-Lancing-Project/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context providers
│   │   ├── pages/         # Page components
│   │   │   ├── admin/     # Admin pages
│   │   │   ├── client/    # Client pages
│   │   │   └── freelancer/# Freelancer pages
│   │   ├── styles/        # CSS files
│   │   ├── App.jsx        # Main app component
│   │   └── index.jsx      # Entry point
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── model/
│   │   └── Schema.js      # Mongoose schemas
│   ├── index.js           # Server entry point
│   ├── SocketHandler.js   # Socket.io handlers
│   ├── .env               # Environment variables
│   └── package.json
│
└── README.md
```

## Prerequisites

- **Node.js** v18 or higher
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/Free-Lancing-Project.git
cd Free-Lancing-Project
```

### 2. Setup Backend

```bash
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/Freelancing
# PORT=6001
# CLIENT_URL=http://localhost:3000

# Start development server
npm run dev
```

### 3. Setup Frontend

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:6001

## Environment Variables

### Server (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `6001` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/Freelancing` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |
| `NODE_ENV` | Environment mode | `development` |
| `JWT_SECRET` | JWT secret key | - |

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new user |
| POST | `/login` | User login |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/fetch-users` | Get all users (admin) |
| GET | `/fetch-freelancer/:id` | Get freelancer profile |
| POST | `/update-freelancer` | Update freelancer profile |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/fetch-projects` | Get all projects |
| GET | `/fetch-project/:id` | Get single project |
| POST | `/new-project` | Create new project |
| POST | `/submit-project` | Submit project work |
| GET | `/approve-submission/:id` | Approve submission |
| GET | `/reject-submission/:id` | Reject submission |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/fetch-applications` | Get all applications |
| POST | `/make-bid` | Submit a bid |
| GET | `/approve-application/:id` | Approve application |
| GET | `/reject-application/:id` | Reject application |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/fetch-chats/:id` | Get chat messages |

## User Roles

| Role | Description |
|------|-------------|
| **Freelancer** | Can browse projects, submit bids, work on projects |
| **Client** | Can post projects, review bids, hire freelancers |
| **Admin** | Can view all users, projects, and applications |

## Scripts

### Client

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Server

```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
```

## Screenshots

*Add screenshots of your application here*

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Acknowledgments

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Socket.io](https://socket.io/)
- [Bootstrap](https://getbootstrap.com/)
