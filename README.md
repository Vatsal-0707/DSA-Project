# Smart Ride Booking and Route Optimization System

## Overview

Smart Ride Booking and Route Optimization System is a Data Structures
and Algorithms (DSA) project that demonstrates how graph algorithms can
be applied to a ride booking application.

The project provides a simple web interface where a user selects a
pickup location and destination. The request is sent to a Node.js
backend, which executes a C++ program implementing Dijkstra's Algorithm
to calculate the shortest route.

------------------------------------------------------------------------

## Features

-   User Registration
-   User Login
-   Passenger Dashboard
-   Ride Booking
-   Shortest Route Calculation
-   Fare Estimation
-   C++ Dijkstra Algorithm
-   Node.js + Express Backend
-   HTML/CSS/JavaScript Frontend

------------------------------------------------------------------------

## Technologies Used

### Frontend

-   HTML5
-   CSS3
-   JavaScript

### Backend

-   Node.js
-   Express.js

### DSA Engine

-   C++

### Database

-   MySQL (for future integration)

------------------------------------------------------------------------

## Data Structures & Algorithms

-   Graph (Adjacency List)
-   Dijkstra's Algorithm

------------------------------------------------------------------------

## Project Structure

``` text
SmartRideBookingSystem/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   └── booking.html
│
├── backend/
│   ├── server.js
│   ├── routeController.js
│   ├── package.json
│   └── node_modules/
│
├── RouteOptimizationEngine/
│   ├── main.cpp
│   └── main.exe
│
└── database/
```

------------------------------------------------------------------------

## Installation

### 1. Install Node.js

Download and install Node.js.

### 2. Install Backend Packages

``` bash
cd backend
npm install
```

### 3. Compile C++ Program

``` bash
cd RouteOptimizationEngine
g++ main.cpp -o main.exe
```

### 4. Start Backend

``` bash
cd backend
node server.js
```

### 5. Run Frontend

Open `frontend/index.html` in your browser (or use Live Server).

------------------------------------------------------------------------

## Working

1.  Login to the application.
2.  Open Dashboard.
3.  Click **Book Ride**.
4.  Select Pickup and Destination.
5.  Click **Find Shortest Route**.
6.  Backend executes the C++ Dijkstra program.
7.  Shortest path, distance, and fare are displayed.

------------------------------------------------------------------------

## Sample Output

    Shortest Route:
    University -> Shopping Mall -> Hospital

    Distance: 10 km

    Fare: ₹200

------------------------------------------------------------------------

## Future Enhancements

-   Google Maps Integration
-   Live Driver Tracking
-   Online Payment
-   AI-based Route Optimization
-   Traffic Prediction
-   Ride History
-   Admin Panel

------------------------------------------------------------------------

## Author

**Project:** Smart Ride Booking and Route Optimization System

**Subject:** Data Structures and Algorithms

**University:** Lovely Professional University
