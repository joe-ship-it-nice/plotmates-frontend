# Plotmates Frontend

Plotmates is a React-based social networking application for gardeners to share grow logs, connect with other gardeners and manage plotmate requests.

## Screenshot

![Plotmates Login Page](./public/screenshot.png)

## Technologies Used

- **React** - frontend framework
- **Vite** - development and build tool
- **React Router** - page navigation
- **React Context** - authentication state management
- **Fetch API** - backend communication
- **CSS** - styling and responsive design

## Features

- User registration and login
- JWT authentication
- Protected routes
- Create and view grow logs
- Public and plotmates-only visibility
- Send and accept plotmate requests
- View personal profile
- Light and dark mode

## Authentication

JWT tokens are stored in localStorage and attached to authenticated API requests using the Bearer Token authorization header.
Logging out removes the stored token.