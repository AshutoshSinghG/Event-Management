# 🎫 Event Booking System

A production-grade **Mini Event Management System** built with **Node.js**, **Express.js**, and **MySQL**. Users can browse upcoming events, book tickets (with race-condition-safe transactions), and record attendance using unique booking codes.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Setup](#local-setup)
  - [Docker Setup (One-Click)](#docker-setup-one-click)
- [API Endpoints](#api-endpoints)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Race Condition Handling](#race-condition-handling)

---

## ✨ Features

- **Browse Events** — List all upcoming events with capacity info
- **Create Events** — Add new events with title, date, and capacity
- **Book Tickets** — Transactional booking with automatic ticket count management
- **Unique Booking Codes** — UUID-based codes generated per booking
- **Attendance Recording** — Check-in using booking code, returns tickets booked
- **Race Condition Safe** — `SELECT ... FOR UPDATE` prevents overselling
- **Input Validation** — Request validation via `express-validator`
- **Swagger Docs** — Interactive API docs at `/api-docs`
- **Docker Ready** — One-click deployment with `docker-compose`

---

## 🛠 Tech Stack

| Layer          | Technology                     |
| -------------- | ------------------------------ |
| Runtime        | Node.js 20+                    |
| Framework      | Express.js                     |
| Database       | MySQL 8.0                      |
| DB Driver      | mysql2 (promise-based)         |
| Validation     | express-validator              |
| API Docs       | Swagger UI + OpenAPI 3.0       |
| Containerization | Docker + Docker Compose      |

---

## 📁 Project Structure

```
├── src/
│   ├── config/
│   │   └── db.js                # MySQL connection pool
│   ├── controllers/
│   │   ├── eventController.js   # Event route handlers
│   │   ├── bookingController.js # Booking route handler
│   │   └── userController.js    # User route handler
│   ├── middlewares/
│   │   ├── errorHandler.js      # Global error handler
│   │   └── validate.js          # Validation middleware
│   ├── routes/
│   │   ├── eventRoutes.js       # Event endpoints
│   │   ├── bookingRoutes.js     # Booking endpoint
│   │   └── userRoutes.js        # User endpoint
│   ├── services/
│   │   ├── eventService.js      # Event business logic
│   │   └── bookingService.js    # Booking logic (transactions)
│   ├── validators/
│   │   ├── eventValidator.js    # Event input rules
│   │   └── bookingValidator.js  # Booking input rules
│   ├── app.js                   # Express app setup
│   └── server.js                # Entry point
├── schema.sql                   # Database schema
├── swagger.yaml                 # OpenAPI 3.0 specification
├── postman_collection.json      # Postman collection
├── docker-compose.yml           # Docker orchestration
├── Dockerfile                   # App container image
├── .env.example                 # Environment template
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **MySQL** ≥ 8.0 (or Docker)
- **npm** ≥ 9

### Local Setup

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd event-booking-system
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   # Edit .env with your MySQL credentials
   ```

4. **Create the database and tables**

   ```bash
   mysql -u root -p < schema.sql
   ```

5. **Start the server**

   ```bash
   # Development (with hot-reload)
   npm run dev

   # Production
   npm start
   ```

6. **Open the API docs**

   Visit [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### Docker Setup (One-Click)

```bash
docker-compose up --build
```

This will:
- Start a MySQL 8.0 container with the schema auto-imported
- Start the Node.js app container once MySQL is healthy
- App available at `http://localhost:3000`
- MySQL available at `localhost:3307`

---

## 🔌 API Endpoints

| Method | Endpoint                 | Description                              |
| ------ | ------------------------ | ---------------------------------------- |
| GET    | `/events`                | List all upcoming events                 |
| POST   | `/events`                | Create a new event                       |
| POST   | `/bookings`              | Book a ticket (transactional)            |
| GET    | `/users/:id/bookings`    | Get all bookings for a user              |
| POST   | `/events/:id/attendance` | Record attendance using a booking code   |
| GET    | `/health`                | Health check endpoint                    |

---

## 📖 API Documentation

Interactive Swagger UI is available at:

```
http://localhost:3000/api-docs
```

The raw OpenAPI specification is in `swagger.yaml`.

---

## 🗄 Database Schema

The schema consists of **4 tables**:

| Table              | Description                                                     |
| ------------------ | --------------------------------------------------------------- |
| `users`            | Registered users (name, email)                                  |
| `events`           | Events with title, date, capacity, and remaining ticket count   |
| `bookings`         | Links a user to an event with a unique booking code (UUID)      |
| `event_attendance` | Records check-in entry time linked to a booking                 |

Key constraints:
- **Foreign keys** on `bookings` → `users` and `events`
- **Unique constraint** on `bookings(user_id, event_id)` to prevent double-booking
- **Unique constraint** on `event_attendance(booking_id)` to prevent duplicate check-ins
- **CHECK constraint** on `remaining_tickets >= 0`

---

## 🔒 Race Condition Handling

The booking endpoint uses a **MySQL transaction** with row-level locking to prevent overselling:

```sql
BEGIN TRANSACTION;
  SELECT remaining_tickets FROM events WHERE id = ? FOR UPDATE;
  -- Check availability
  INSERT INTO bookings ...;
  UPDATE events SET remaining_tickets = remaining_tickets - 1 WHERE id = ?;
COMMIT;
```

`FOR UPDATE` locks the event row during the transaction, ensuring that concurrent booking requests are serialized and will never oversell tickets.

---

## 📬 Postman Collection

Import `postman_collection.json` into Postman. The collection uses a `{{baseUrl}}` variable (defaults to `http://localhost:3000`).

---

## 📄 License

ISC
