# CloudVault – RESTful Secure API & Resource Management Hub

## Project Overview

CloudVault is a REST API developed using Node.js and Express.js for managing notes and website links. This project is part of my SkillMe Node.js internship.

## Week 1: Your First Express API

### Technologies Used

- Node.js
- Express.js
- Postman
- VS Code
- Git and GitHub

### Features

- Retrieve all vault items
- Retrieve individual items using IDs
- Filter items by type
- Handle invalid IDs with 404 responses
- Display vault statistics
- In-memory data storage

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server status |
| GET | /api/items | Retrieve all items |
| GET | /api/items/:id | Retrieve a specific item |
| GET | /api/items?type=note | Retrieve notes |
| GET | /api/items?type=link | Retrieve links |
| GET | /api/stats | Display statistics |

### How to Run

1. Install dependencies using `npm install`.
2. Start the server using `npm start`.
3. Access the API at http://localhost:3000.

### Testing

All seven API requests were successfully tested using Postman, including the 404 error response and optional statistics endpoint.

### Developer

Mithesh Nagothu

SkillMe Node.js Internship – Week 1
## Week 2 – Full CRUD, Validation & Middleware

### Features Implemented

- Complete CRUD operations using GET, POST, PUT and DELETE.
- JSON request body handling using Express middleware.
- Reusable input validation.
- Appropriate HTTP status codes (200, 201, 400, 404).
- Custom request logger with method, URL and timestamp.
- Modular routing using Express Router.
- Tag-based filtering (optional stretch goal).
- Postman collection for API testing.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/items | Retrieve all items |
| GET | /api/items/:id | Retrieve an individual item |
| POST | /api/items | Create a new item |
| PUT | /api/items/:id | Update an existing item |
| DELETE | /api/items/:id | Delete an item |
| GET | /api/items?type=note | Filter notes |
| GET | /api/items?type=link | Filter links |
| GET | /api/items?tag=study | Filter by tag |
| GET | /api/stats | Retrieve statistics |

### Validation Rules

- Title is required and must contain fewer than 100 characters.
- Type must be note or link.
- Link content must start with http.
- Tags must be an array of strings.

### API Testing

All CRUD operations, validation errors, filtering and unknown ID responses were successfully tested using Postman.

The exported Postman collection is included in the repository.

### Storage

Data is currently stored in memory and resets when the server restarts.

### Week 2 Status

Completed, including the optional tag filtering feature.