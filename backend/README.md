# Backend (Smart Bills System)

Run the backend and MongoDB (production image build) with Docker Compose.

Production (Docker):

1. From the `backend` folder build and start services:

```bash
cd backend
npm run db:start
```

2. View logs:

```bash
docker-compose logs -f
```

3. Stop services:

```bash
npm run db:stop
```

Development (local):

1. Ensure you have Node.js and MongoDB running locally (or start MongoDB via Docker):

```bash
# Start local MongoDB via Docker (optional)
docker run -d -p 27017:27017 --name mongodb -v mongodbdata:/data/db mongo:7.0

cd backend
npm install
npm run dev
```

2. The backend listens on port `5000` by default. The app reads `MONGO_URI` from `backend/.env`.

Notes:
- `npm run db:start` uses `docker-compose` to build a production image for the backend and runs MongoDB.
- For hot-reload during development, run `npm run dev` locally; the production container runs compiled code.