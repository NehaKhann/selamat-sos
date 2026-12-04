# Local and hosted configuration

Create backend/.env from backend/.env.example. APP_ENV selects development or production. DATABASE_URL selects SQLite or PostgreSQL. JWT_SECRET must be at least 32 characters in production, and DEMO_DISPATCHER_PASSWORD must be at least 16. Configure exact HTTPS CORS origins, the demo username, and retention. The default audio limit is 2 MiB and the default retention window is 24 hours.

## Groq

Use a Groq project/account within the approved usage limits. Create a server API key at [Groq Console](https://console.groq.com/keys) and enter it as GROQ_API_KEY in backend/.env. Set MOCK_AI=false, configure GROQ_CHAT_MODEL and GROQ_WHISPER_MODEL, then restart. Use the account's [active models list](https://console.groq.com/docs/models) to check access and verify one fictional text request and one consented fictional audio request. The defaults are openai/gpt-oss-20b and whisper-large-v3-turbo. The account was not available during development.

## Neon, Render and Vercel

1. If authorized, create a Neon PostgreSQL project and obtain a connection string with TLS enabled. Put it in the backend environment as DATABASE_URL. The app converts its postgresql scheme to psycopg when needed.
2. Run `python -m alembic upgrade head` against the intended database before testing. Verify via API health and the demo after restart. Keep database credentials in the backend environment.
3. In Render, create a web service with root `SELAMAT-SOS/backend` in the parent repository. The supplied blueprint is `SELAMAT-SOS/render.yaml`. Build with `pip install -r requirements.txt`. Start with the migration and Uvicorn command from the blueprint. Set APP_ENV=production and the production environment listed above. Use `/api/health` for the health check.
4. In Vercel, select `SELAMAT-SOS/frontend` as the Vite project root, build with `npm run build` and publish `dist`. Set VITE_API_BASE_URL to the HTTPS backend URL. Enter the exact Vercel origin in CORS_ALLOWED_ORIGINS and restart the backend.
5. Verify microphone and geolocation in HTTPS, authentication, CORS and unauthorized access. Check the first request after a backend cold start. Hosted capacity, model access and Postgres behavior need live verification.

PostgreSQL stores permitted demo audio in row data so it is independent of Render's filesystem. Production setup and public deployment require owner authorization.
