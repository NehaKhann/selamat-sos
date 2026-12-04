import json
from pathlib import Path
from time import perf_counter

from app.config import settings
from app.intelligence import process
from app.scenarios import SCENARIOS

samples = list(SCENARIOS.values()) + [
    ("en", "flood", "Nobody is trapped."), ("ms", "flood", "Air sedang naik."),
    ("zh", "flood", "洪水正在上涨"), ("ta", "medical", "எனக்கு உதவி தேவை."),
    ("en", "medical", "There is no severe bleeding."), ("en", "other", "Location unknown."),
]
results = []
if not settings().mock_ai:
    raise SystemExit("Set MOCK_AI=true to run the local fictional benchmark.")
for language, category, message in samples:
    payload = {
        "idempotency_key": "00000000-0000-4000-8000-000000000000",
        "language": language, "category": category, "text": message,
        "survival": True, "consent": True, "fictional": True,
    }
    start = perf_counter()
    analysis = process(payload)
    results.append({
        "language_hint": language, "caller_category": category, "extracted_category": analysis.get("emergency_type"),
        "people": analysis.get("people_count"), "battery": analysis.get("battery_pct"),
        "trapped": analysis.get("trapped_count"), "hazards": analysis.get("hazards", []),
        "entrapment": analysis.get("entrapment"), "connectivity": analysis.get("connectivity"),
        "injuries": analysis.get("injuries"), "coordinates_inferred": False,
        "source_evidence_count": len(analysis.get("evidence", [])), "urgency": analysis["final_urgency"],
        "rules": [item["rule"] for item in analysis["triggered_rules"]], "location_supplied": False,
        "bilingual": bool(analysis.get("summary_en") and analysis.get("summary_ms")),
        "mode": analysis["mode"], "duration_ms": round((perf_counter() - start) * 1000, 3),
        "compact_fixture_bytes": len(json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode()),
    })
output = Path(__file__).resolve().parents[2] / "docs" / "evaluation.json"
output.write_text(json.dumps(results, indent=2), encoding="utf-8")
print(f"Wrote {len(results)} fictional scenario results to docs/evaluation.json.")
