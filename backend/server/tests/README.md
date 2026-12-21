# Backend API tests

The API tests start a fresh `mongodb-memory-server` instance in `beforeAll` and pass its generated URI directly to `mongoose.connect`. They import `app.js`, which does not start the production server or connect to a database, and never read or fall back to `MONGO_URI`. A test-only `SECRET_KEY` is set before importing the app. Collections are emptied after each test; `afterAll` disconnects Mongoose and stops the in-memory server.

The memory server uses a temporary local MongoDB process rather than the application's configured database, so test data is discarded when the suite ends. If MongoDB Memory Server cannot start, the suite fails instead of connecting to a real database.
