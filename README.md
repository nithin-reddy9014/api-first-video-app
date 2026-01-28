# API-First Video App

## Architecture
React Native → Node.js (Express) → MongoDB  
YouTube is fully abstracted behind backend APIs.

## Features
- JWT authentication
- API-controlled dashboard videos
- Secure token-based video playback
- Thin React Native client
- No direct YouTube access from frontend

## Tech Stack
- Frontend: React Native (Expo)
- Backend: Node.js, Express
- Database: MongoDB
- Auth: JWT

## How to Run

### Backend
```bash
cd video-app-backend
npm install
npm run start
