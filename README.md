<div align="center">

# 🚌 Bus Booking System

**A full-stack MERN Bus Ticket Booking web application with route search, live seat availability, date-based seat reservation, and payment confirmation.**

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.18.7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.3.0-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9.13-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## ✨ Features

- 🔍 **Search Buses by Route (`Book Bus`)** — Filter buses by **From**, **To** (`Coimbatore`, `Pollachi`, `Chennai`, `Madurai`, `Salem`), **Travel Date**, and **Number of Seats**.
- 🗺️ **Browse All Buses (`View Available Buses`)** — View all 40 buses with **live available seat counts** synced with MongoDB reservations, and book directly by selecting travel date and seat count on the seat selection page.
- 💺 **Interactive Seat Selection** — Displays all seats (`Available`, `Selected`, `Booked`), merges pre-booked seats with database reservations per bus and date, and disables already booked seats to prevent double-booking.
- 💳 **Payment & Booking Confirmation** — Supports **UPI**, **Credit Card**, **Debit Card**, **Net Banking**, and **Cash**, storing confirmed bookings and per-seat reservations in MongoDB.
- 🔒 **Concurrency-Safe Seat Reservations** — Enforces a unique compound index on `(busId, travelDate, seatNumber)` in MongoDB so the same seat cannot be booked twice for the same bus and date.

---

## 🔄 Booking Flow

```mermaid
flowchart LR
    A["🏠 Home"] --> B["🔎 Book Bus (/bookbus)"]
    A --> C["🚌 View Available Buses (/searchbus)"]
    B --> D["📋 Filtered Buses (/filtered-buses)"]
    D --> E["💺 Seat Selection (/seat-selection)"]
    C -->|"Pick Date & Seats"| E
    E --> F["💳 Payment (/payment)"]
    F -->|"POST /bookings"| G["🗄️ MongoDB (Booking + SeatReservation)"]
```

---

## 📁 Project Structure

```text
bus-ticket-booking/
├── backend/
│   ├── model/
│   │   ├── booking.js           # Booking schema (bookingId, bus details, seats, payment)
│   │   ├── createbus.js         # Busbook schema
│   │   └── seatreservation.js   # SeatReservation schema with unique index
│   ├── .env                     # PORT and MONGO_URI configuration
│   ├── package.json
│   └── server.js                # Express server & REST API endpoints
└── frontend/
    ├── src/
    │   ├── App.js               # Router configuration
    │   ├── Home.js              # Landing page (Book Bus / View Available Buses)
    │   ├── Bookbus.js           # Route, date, and seat count search form
    │   ├── Searchbus.js         # All available buses list with live seat counts
    │   ├── FilteredBuses.js     # Buses filtered by From & To route
    │   ├── SeatSelection.js     # Interactive seat picker & date/seat inputs
    │   ├── Payment.js           # Payment method selection & booking submission
    │   └── BusData.js           # Static catalog of 40 buses
    └── package.json
```

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| ![Frontend](https://img.shields.io/badge/Frontend-React_19-0EA5E9?style=flat-square) | React, React Router DOM, React Scripts |
| ![Backend](https://img.shields.io/badge/Backend-Express_5-10B981?style=flat-square) | Node.js, Express, CORS, Dotenv |
| ![Database](https://img.shields.io/badge/Database-MongoDB-22C55E?style=flat-square) | MongoDB, Mongoose |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| ![GET](https://img.shields.io/badge/GET-22C55E?style=flat-square) | `/` | Health / welcome message |
| ![GET](https://img.shields.io/badge/GET-22C55E?style=flat-square) | `/bookings` | Fetch all saved bookings |
| ![POST](https://img.shields.io/badge/POST-3B82F6?style=flat-square) | `/bookings` | Reserve seats and save a new booking |
| ![GET](https://img.shields.io/badge/GET-22C55E?style=flat-square) | `/reserved-seats` | Get reserved seats by `?busId=&travelDate=`, or all buses when omitted |
| ![GET](https://img.shields.io/badge/GET-22C55E?style=flat-square) | `/getbus`, `/getbus/:id` | Fetch bus records from `Busbook` |
| ![POST](https://img.shields.io/badge/POST-3B82F6?style=flat-square) | `/newbusbook` | Insert a new `Busbook` record |
| ![PUT](https://img.shields.io/badge/PUT-F59E0B?style=flat-square) | `/updbusbook/:id` | Update a `Busbook` record |
| ![DELETE](https://img.shields.io/badge/DELETE-EF4444?style=flat-square) | `/delbusbook/:id` | Delete a `Busbook` record |

---

## 🚀 Getting Started

> [!IMPORTANT]
> Make sure **MongoDB** is running locally before starting the backend server.

### 1. Configure Environment Variables

In `backend/.env`:

```env
PORT=3500
MONGO_URI="mongodb://localhost:27017/ticket"
```

### 2. Start the Backend Server

```bash
cd bus-ticket-booking/backend
npm install
node server.js
```

> [!NOTE]
> The backend server runs on `http://localhost:3500`.

### 3. Start the Frontend App

```bash
cd bus-ticket-booking/frontend
npm install
npm start
```

> [!TIP]
> Open `http://localhost:3000` in your browser to use the **Bus Booking System**.

