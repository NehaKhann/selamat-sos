import asyncio
import os
import secrets
from uuid import NAMESPACE_URL, UUID, uuid5

from fastapi import BackgroundTasks

os.environ["MOCK_AI"] = "true"

from app.config import settings  # noqa: E402
from app.main import create_case  # noqa: E402
from app.models import Case  # noqa: E402
from app.repository import Session, demo_cases  # noqa: E402
from app.scenarios import SCENARIOS  # noqa: E402
from app.schemas import Report  # noqa: E402


def main():
    if not settings().database_url.startswith("sqlite:"):
        raise SystemExit("Team seed requires a local SQLite database.")
    count = 0
    for name, (language, category, message) in SCENARIOS.items():
        key = UUID(bytes=uuid5(NAMESPACE_URL, f"selamat-sos/seed/v1/{name}").bytes, version=4)
        with Session() as db:
            if db.scalar(demo_cases().where(Case.idempotency_key == str(key))):
                continue
        tasks = BackgroundTasks()
        report = Report(idempotency_key=key, category=category, language=language, text=message,
                        consent=True, fictional=True)
        create_case(report, secrets.token_urlsafe(32), tasks, actor="team seed")
        asyncio.run(tasks())
        count += 1
    print(f"Fictional seed complete. Added {count} rows.")


if __name__ == "__main__":
    main()
