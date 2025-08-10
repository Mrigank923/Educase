# Educase - School Management API

## Project Overview

Educase is a RESTful API for managing school information with location-based search capabilities. The API allows you to add schools with their geographical coordinates and retrieve schools sorted by distance from a given location. Built with Node.js, Express, and MySQL, it provides a robust foundation for educational institution management systems.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **MySQL** (v8.0 or higher) - or Docker for containerized setup
- **Git** (for cloning the repository)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Mrigank923/Educase.git
cd Educase
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_mgmt
```

### 4. Database Setup

#### Option A: Using Docker (Recommended)

The project includes Docker Compose for easy database setup:

```bash
# Start MySQL database
docker-compose up mysql -d

# Wait for database to be ready, then create the schools table
mysql -h localhost -P 3306 -u root -pexamplepassword school_mgmt
```

#### Option B: Manual MySQL Setup

1. Create a MySQL database:
```sql
CREATE DATABASE school_mgmt;
```

2. Create the schools table:
```sql
USE school_mgmt;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  
);
```

## Running the Project

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot reload enabled.

### Production Mode

```bash
npm start
```

### Using Docker (Full Stack)

To run both the API and database together:

```bash
docker-compose up
```

This will start both the MySQL database and the Node.js API server.

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Health Check
- **GET** `/`
- **Description**: Health check endpoint
- **Response**: `"School API running"`

### Schools Endpoints

#### Add School
- **POST** `/api/addSchool`
- **Description**: Add a new school to the database
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "name": "North High School",
  "address": "123 North St, Townsville",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```
- **Response** (201 Created):
```json
{
  "id": 1,
  "name": "North High School",
  "address": "123 North St, Townsville",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

#### List Schools (Sorted by Distance)
- **GET** `/api/listSchools?lat=40.7128&lng=-74.0060`
- **Description**: Get schools sorted by distance from specified coordinates
- **Query Parameters**:
  - `lat` (required): Latitude (-90 to 90)
  - `lng` (required): Longitude (-180 to 180)
- **Response** (200 OK):
```json
{
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "North High School",
      "address": "123 North St, Townsville",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "distance_km": 0.0
    },
    {
      "id": 2,
      "name": "South High School",
      "address": "456 South Ave, Cityville",
      "latitude": 40.7589,
      "longitude": -73.9851,
      "distance_km": 5.2
    }
  ]
}
```

## Testing with Postman

### Public Collection

You can access the complete Postman collection directly:
**[Educase API Collection](https://www.postman.com/hotel-crew/educase/example/39313531-4860b880-ec6a-4780-9d22-838ce4e59e58/educase?action=share&creator=39313531&ctx=documentation)**

### Import Collection

1. Open Postman
2. Click "Import" button
3. Import the `postman_collection.json` file from the project root
4. The collection includes pre-configured requests for both endpoints

### Manual Testing

#### Test Add School
1. Create a new POST request to `http://localhost:3000/api/addSchool`
2. Set header: `Content-Type: application/json`
3. Add body:
```json
{
  "name": "Test School",
  "address": "123 Test St, Test City",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

#### Test List Schools
1. Create a new GET request to `http://localhost:3000/api/listSchools?lat=40.7128&lng=-74.0060`
2. Send the request to see schools sorted by distance

## Folder Structure

```
Educase/
├── src/
│   ├── app.js              # Main application entry point
│   ├── controllers/        # Request handlers
│   │   └── schoolsController.js
│   ├── db/                 # Database configuration
│   │   └── pool.js
│   ├── middlewares/        # Express middlewares
│   │   └── errorHandler.js
│   ├── models/             # Database models
│   │   └── schoolModel.js
│   ├── routes/             # API route definitions
│   │   └── schools.js
│   └── validators/         # Input validation
│       └── schoolsValidators.js
├── docker-compose.yml      # Docker services configuration
├── Dockerfile             # Docker image configuration
├── package.json           # Node.js dependencies and scripts
├── postman_collection.json # Postman collection for testing
└── README.md              # This file
```

### Key Files Explained

- **`src/app.js`**: Express server setup, middleware configuration, and route registration
- **`src/controllers/`**: Business logic for handling HTTP requests
- **`src/models/`**: Database operations and queries
- **`src/routes/`**: API endpoint definitions and routing
- **`src/validators/`**: Input validation using express-validator
- **`src/db/pool.js`**: MySQL connection pool configuration
- **`docker-compose.yml`**: Multi-container Docker setup for development

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Invalid input data or missing required fields
- **500 Internal Server Error**: Database or server errors
- **Validation Errors**: Detailed error messages for invalid input
