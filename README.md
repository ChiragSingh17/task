# Scalable REST API with React UI

This MERN project includes:

- Express backend with JWT authentication and role-based access
- MongoDB-based data model for users and tasks
- React frontend for register/login and protected CRUD dashboard
- API documentation via Swagger
- Scalability notes for deployment and caching

## Setup

1. Copy `.env.example` to `.env` and update values.
2. Run `npm run setup` from the project root.
3. Start the backend server:
   - `npm run dev`
4. Start the frontend app:
   - `npm run client`

## API Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/:id`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`
- `GET /api/v1/docs`

## Frontend

command `npm run client`
Open `http://localhost:5173`

## Docker

Build and run the API with Docker Compose:

```bash
docker compose up --build
```

The backend will be available at `http://localhost:5000` and MongoDB at port `27017`.

## Environment

Required values in `.env`:

- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_CODE`

## Scalability Note

This structure cleanly separates API routes, models, middleware, and frontend assets.
As traffic grows, the app can be split into services for authentication, tasks, and frontend delivery.
Using a dedicated cache layer (Redis) and a reverse proxy/load balancer for the API are next steps for performance.
