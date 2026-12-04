from sqlalchemy import create_engine, event, select
from sqlalchemy.orm import sessionmaker

from .config import settings
from .models import Case

engine = create_engine(settings().database_url, pool_pre_ping=True)
Session = sessionmaker(engine)


if engine.dialect.name == "sqlite":
    @event.listens_for(engine, "connect")
    def sqlite_foreign_keys(connection, _record):
        connection.execute("PRAGMA foreign_keys=ON")


def demo_cases():
    return select(Case).where(Case.is_demo.is_(True))


def demo_case(db, case_id):
    return db.scalar(demo_cases().where(Case.id == case_id))
