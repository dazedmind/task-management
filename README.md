# Task Management App

A fullstack task management application built with React/Vite (frontend) and Express/Node.js (backend), using Drizzle ORM and Neon (PostgreSQL).

## Tech Stack

- **Frontend:** React, Vite, TypeScript, TanStack Query, Tailwind CSS, shadcn/ui
- **Backend:** Express.js, TypeScript, tsx
- **Database:** Neon (PostgreSQL), Drizzle ORM

## Prerequisites

- Node.js v18+
- A [Neon](https://neon.tech) account with a database set up

## Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   cd backend && npm install
   ```

2. Create a `.env` file in the root folder:
   ```
   DATABASE_URL=your_neon_connection_string_here
   ```

3. Push the database schema:
   ```bash
   npx drizzle-kit push
   ```

## Running the App

Start the frontend and backend in separate terminals.

**Frontend**
```bash
npm run dev
```
Runs on `http://localhost:5173`

**Backend**
```bash
npm run backend
```
Runs on `http://localhost:3000`

## Features

- Add, edit, and delete tasks
- Mark tasks as complete or incomplete
- Search tasks by title
- Filter tasks by All, Active, or Inactive
- Search and filter work together