# Civic Portal - Complaints Management Application

## Overview
A fullstack complaints management application featuring a public-facing interface for viewing civic content and submitting complaints, plus an admin dashboard for content and complaint management.

## Features

### Public Interface
- **Home Page**: Hero section with navigation to all content sections, preview cards for News, Events, Services, and Decisions
- **News Page**: Browse latest news with pagination
- **Events Page**: View upcoming community events with pagination
- **Services Page**: Explore available civic services with pagination
- **Decisions Page**: Read council decisions and resolutions with pagination
- **About Page**: Team member carousel and organization information
- **Complaint Form**: Submit complaints with name, phone, description, and optional image upload

### Admin Dashboard
- **Login**: Single admin authentication (no signup)
- **Content Management**: CRUD operations for News, Events, Services, and Decisions
- **Complaints Management**: View all complaints in table format, filter by status (Uncompleted, Completed, Trash), view details with images, change status

## Tech Stack
- **Frontend**: React + TypeScript, Vite, Tailwind CSS, Shadcn/UI, React Query, Wouter
- **Backend**: Express.js, TypeScript, express-session for auth
- **Storage**: In-memory storage (MemStorage)
- **File Uploads**: Multer for complaint image handling

## Project Structure
```
client/
  src/
    components/
      cards/           # ContentCard, MemberCard
      layout/          # Navbar, Footer
      ui/              # Shadcn components
    pages/
      home.tsx         # Public home page
      news.tsx         # Public news listing
      events.tsx       # Public events listing
      services.tsx     # Public services listing
      decisions.tsx    # Public decisions listing
      about.tsx        # About page with team carousel
      complaint.tsx    # Complaint submission form
      admin/
        login.tsx      # Admin login page
        dashboard.tsx  # Admin dashboard layout
        sections/      # CRUD interfaces for each content type
    App.tsx            # Main app with routing
server/
  routes.ts            # API endpoints
  storage.ts           # In-memory data storage
shared/
  schema.ts            # TypeScript types and Zod schemas
```

## API Endpoints

### Public Endpoints
- `GET /api/news` - List all news
- `GET /api/events` - List all events
- `GET /api/services` - List all services
- `GET /api/decisions` - List all decisions
- `GET /api/members` - List team members
- `POST /api/complaints` - Submit a complaint (multipart form data)

### Admin Endpoints (require authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/me` - Get current user
- `POST/PUT/DELETE /api/news/:id` - News CRUD
- `POST/PUT/DELETE /api/events/:id` - Events CRUD
- `POST/PUT/DELETE /api/services/:id` - Services CRUD
- `POST/PUT/DELETE /api/decisions/:id` - Decisions CRUD
- `GET /api/complaints` - List all complaints
- `PATCH /api/complaints/:id/status` - Update complaint status

## Default Admin Credentials
- Username: `admin`
- Password: `admin123`

## Running the Application
The application runs on port 5000, serving both the frontend and backend from the same port.
