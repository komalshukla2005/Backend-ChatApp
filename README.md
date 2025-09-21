# ChatWave Backend 💬

A real-time chat application backend built with Node.js, Express.js, MongoDB, and Socket.io. This application supports user authentication, one-on-one messaging, group chats, and real-time communication features.

## ✨ Features
- **User Authentication**: Secure signup, login, and logout with JWT tokens
- **Real-time Messaging**: Instant messaging using Socket.io
- **One-on-One Chat**: Private conversations between users
- **Group Chat**: Create and manage group conversations
- **Online Status**: Track user online/offline status
- **Typing Indicators**: Real-time typing notifications
- **Message Status**: Track message delivery status (sent, delivered, read)
- **User Management**: Add/remove users from group chats
- **Chat Management**: Rename groups, manage group admins

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Real-time Communication**: Socket.io
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv
- **CORS**: Cross-Origin Resource Sharing enabled

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   bash
   git clone <repository-url>
   cd chatwave-backend

2. **Install dependencies**
   bash
   npm install
   

3. **Environment Setup**
   
   Create a .env file in the root directory and add the following variables:
   env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/chatwave
   JWT_SECRET=your_jwt_secret_key_here

4. **Start the application**
   
   **Development mode:**
   bash
   npm run dev

   **Production mode:**
   bash
   npm start

The server will start on `http://localhost:5000` (or your specified PORT)




## 🔗 API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout (requires authentication)

### Chat Routes
- `POST /api/chat` - Access or create one-on-one chat
- `GET /api/chat` - Fetch all chats for logged-in user
- `POST /api/chat/group` - Create group chat
- `PUT /api/chat/rename` - Rename group chat
- `PUT /api/chat/groupadd` - Add user to group
- `PUT /api/chat/groupremove` - Remove user from group

### Message Routes
- `POST /api/message` - Send a message
- `GET /api/message/:chatId` - Get all messages for a specific chat

## 🔌 Socket.io Events

### Client to Server Events
- `setup` - User joins their personal room
- `join chat` - User joins a specific chat room
- `typing` - User starts typing
- `stop typing` - User stops typing
- `new message` - Send a new message
- `disconnect` - User disconnects

### Server to Client Events
- `connected` - Confirmation of successful connection
- `typing` - Broadcast typing status
- `stop typing` - Broadcast stop typing status
- `message received` - New message received

## 🔐 Authentication

This application uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

Authorization: Bearer <your_jwt_token>


### Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token signing
- `NODE_ENV` - Environment mode (development/production)

### CORS Configuration
The application is configured to accept requests from all origins (`origin: "*"`). For production, consider restricting this to specific domains.

## 🚨 Error Handling

The application includes comprehensive error handling:
- Input validation errors (400)
- Authentication errors (401)
- Not found errors (404)
- Server errors (500)

## 🔮 Future Enhancements

- [ ] Message encryption
- [ ] Push notifications
- [ ] Message search functionality
