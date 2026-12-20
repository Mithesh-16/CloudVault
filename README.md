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