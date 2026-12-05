import sqlalchemy as sa
from alembic import op

revision = "0002"
down_revision = "0001"


def upgrade():
    op.create_table(
        "case_photos",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("case_id", sa.String(36), sa.ForeignKey("cases.id", ondelete="CASCADE"), nullable=False),
        sa.Column("uploaded_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("uploader", sa.String(80), nullable=False),
        sa.Column("mime_type", sa.String(20), nullable=False),
        sa.Column("original", sa.LargeBinary(), nullable=False),
        sa.Column("consent", sa.Boolean(), nullable=False),
    )
    op.create_index("ix_case_photos_case_id", "case_photos", ["case_id"])
    op.create_index("ix_case_photos_uploaded_at", "case_photos", ["uploaded_at"])


def downgrade():
    op.drop_table("case_photos")
