# Architecture

React/Vite caller and dispatcher interfaces use a FastAPI JSON/multipart API. SQLAlchemy persists demo cases and events in SQLite locally or PostgreSQL. The API stages receipt before AI processing. Caller access uses a possession token and dispatchers use authenticated, expiring JWTs.
