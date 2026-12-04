import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None


def upgrade():
    stamp = sa.DateTime(timezone=True)
    op.create_table(
        "cases",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("public_case_reference", sa.String(18), nullable=False, unique=True),
        sa.Column("caller_access_token_hash", sa.String(64), nullable=False),
        sa.Column("idempotency_key", sa.String(36), nullable=False, unique=True),
        sa.Column("fingerprint", sa.String(64), nullable=False),
        sa.Column("created_at", stamp, nullable=False),
        sa.Column("updated_at", stamp, nullable=False),
        sa.Column("status", sa.String(20), nullable=False),
        sa.Column("processing_status", sa.String(20), nullable=False),
        sa.Column("is_demo", sa.Boolean(), nullable=False),
        sa.Column("report", sa.JSON(), nullable=False),
        sa.Column("intelligence", sa.JSON()),
        sa.Column("original_audio", sa.LargeBinary()),
        sa.Column("audio_mime", sa.String(40)),
        sa.Column("transcript", sa.Text()),
        sa.Column("assigned_agency", sa.String(30)),
        sa.Column("notes", sa.Text()),
        sa.Column("revision", sa.Integer(), nullable=False),
    )
    for column in ("created_at", "status", "is_demo"):
        op.create_index("ix_cases_" + column, "cases", [column])
    op.create_table(
        "case_events",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("case_id", sa.String(36), sa.ForeignKey("cases.id", ondelete="CASCADE"), nullable=False),
        sa.Column("timestamp", stamp, nullable=False),
        sa.Column("actor", sa.String(30), nullable=False),
        sa.Column("event", sa.String(30), nullable=False),
        sa.Column("detail", sa.Text()),
    )
    op.create_index("ix_case_events_case_id", "case_events", ["case_id"])
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("username", sa.String(80), unique=True, nullable=False),
        sa.Column("password_hash", sa.Text(), nullable=False),
        sa.Column("role", sa.String(20), nullable=False),
        sa.Column("created_at", stamp, nullable=False),
    )


def downgrade():
    for table in ("case_events", "cases", "users"):
        op.drop_table(table)
