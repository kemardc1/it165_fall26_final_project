
# Maintenance Management System

## Student Information

- Name: Kemar Chung
- Course: IT165 - Full Stack Web Application Development
- Institution: Monroe University
- Semester: Fall 2026

## Project Description

The Maintenance Management System is a full-stack
MERN application designed to help technicians
manage equipment maintenance records.

The application allows users to add maintenance
records, update repair statuses, delete records,
and monitor maintenance activities through a
dashboard.

The project was inspired by industrial equipment
and conveyor maintenance operations.

## Technologies Used

- MongoDB Atlas
- Express.js
- React.js
- Node.js
- Mongoose
- Bootstrap
- Vite
- Wikipedia REST API
- Git and GitHub

## Application Features

- Maintenance management dashboard
- Create maintenance records
- View maintenance records
- Update maintenance status
- Delete maintenance records
- MongoDB database storage
- External technical resources
- Responsive user interface
- Loading states and error handling

## System Architecture

The React frontend communicates with the Express
backend through REST API endpoints.

The backend uses Mongoose to connect to MongoDB
Atlas, where maintenance records are stored.

The frontend also retrieves technical resources
from the public Wikipedia MediaWiki API.

## Project Structure

- backend/
  - server.js
  - package.json
  - .env (local configuration only)
  - .gitignore
- frontend/
  - src/
  - App.jsx (inside src)
  - package.json
- README.md

## Backend API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/status | Check connection |
| GET | /api/maintenance | Retrieve records |
| POST | /api/maintenance | Create record |
| PUT | /api/maintenance/:id | Update record |
| DELETE | /api/maintenance/:id | Delete record |

## Installation Instructions

### Requirements

- Node.js and npm
- MongoDB Atlas account
- Git

### Backend Setup

Open a terminal in the project folder.

    cd backend
    npm install

Create a .env file inside the backend folder.

Add the following environment variables:

    MONGO_URI=your_mongodb_connection_string
    PORT=5000

Use your own MongoDB database credentials.

Authorize your current IP address in MongoDB Atlas.

Start the backend server:

    node server.js

The backend runs at:

http://localhost:5000

### Frontend Setup

Open a second terminal in the project folder.

    cd frontend
    npm install
    npm run dev

Open the application at:

http://localhost:5173

If Vite assigns a different port, use the
address displayed in the terminal.

Windows PowerShell users can use npm.cmd
instead of npm if scripts are restricted.

## External API Integration

The application uses the free Wikipedia
MediaWiki API to retrieve maintenance-related
technical resources.

API endpoint:

https://en.wikipedia.org/w/api.php

The application displays article titles and
provides links to technical information.

No API key is required.

## Security

Database credentials are stored in the .env file.

The .gitignore file prevents sensitive credentials
from being uploaded to GitHub.

Mongoose provides database schema validation.

This application is an educational prototype
and does not implement user authentication.

## Challenges and Solutions

One challenge was connecting the Express backend
to MongoDB Atlas.

The connection issue was resolved by authorizing
the correct public IP address in MongoDB Atlas.

Another challenge was connecting the React
frontend to the backend API and managing
maintenance records using React state.

## Conclusion

This project demonstrates my understanding of
full-stack application development using the
MERN stack, REST APIs, database integration,
React components and responsive web design.

## Author

Kemar Chung
Monroe University
IT165 Final Project
