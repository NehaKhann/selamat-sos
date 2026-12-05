from datetime import datetime
from typing import Literal

from pydantic import UUID4, BaseModel, ConfigDict, Field, model_validator

Category = Literal["flood", "fire", "accident", "medical", "crime", "other"]
Urgency = Literal["unknown", "green", "orange", "red"]
Agency = Literal["Bomba", "PDRM", "KKM/Ambulance", "APM", "NADMA", "Other", "Unknown"]


class Strict(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class Report(Strict):
    idempotency_key: UUID4
    category: Category
    text: str = Field("", max_length=1500)
    language: Literal["en", "ms", "zh", "ta"] | None = None
    latitude: float | None = Field(None, ge=-90, le=90)
    longitude: float | None = Field(None, ge=-180, le=180)
    accuracy_m: float | None = Field(None, ge=0, le=100000)
    location_timestamp: datetime | None = None
    location_source: Literal["device", "fictional"] | None = None
    manual_location: str | None = Field(None, max_length=180)
    people_count: int | None = Field(None, ge=0, le=1000)
    battery_pct: int | None = Field(None, ge=0, le=100)
    network: Literal["stable", "weak", "offline", "unknown"] = "unknown"
    injured: bool | None = None
    children: bool | None = None
    elderly: bool | None = None
    mobility_limitations: bool | None = None
    survival: bool = False
    consent: Literal[True]
    fictional: Literal[True]
    audio_consent: bool = False

    @model_validator(mode="after")
    def location(self):
        if (self.latitude is None) != (self.longitude is None):
            raise ValueError("Provide both coordinates or neither.")
        if self.latitude is None and (
            self.accuracy_m is not None or self.location_timestamp is not None or self.location_source is not None
        ):
            raise ValueError("Location metadata requires coordinates.")
        return self


class Evidence(Strict):
    field: str = Field(max_length=50)
    value: str = Field(max_length=200)
    source_excerpt: str = Field(min_length=1, max_length=300)


class Intelligence(Strict):
    source_language: str | None = Field(None, max_length=40)
    emergency_type: Category | Literal["unknown"] = "unknown"
    urgency: Urgency = "unknown"
    urgency_reason: str = Field("Insufficient information.", max_length=480)
    people_count: int | None = Field(None, ge=0, le=1000)
    trapped_count: int | None = Field(None, ge=0, le=1000)
    battery_pct: int | None = Field(None, ge=0, le=100)
    situation: str | None = Field(None, max_length=350)
    entrapment: Literal["vehicle", "building", "other"] | None = None
    children: bool | None = None
    elderly: bool | None = None
    mobility_constraints: str | None = Field(None, max_length=250)
    connectivity: Literal["stable", "weak", "offline"] | None = None
    injuries: str | None = Field(None, max_length=250)
    hazards: list[str] = Field(default_factory=list, max_length=8)
    vulnerable_people: str | None = Field(None, max_length=250)
    location_clues: list[str] = Field(default_factory=list, max_length=8)
    recommended_agency: Agency = "Unknown"
    summary_en: str = Field(min_length=1, max_length=1200)
    summary_ms: str = Field(min_length=1, max_length=1200)
    translated_en: str = Field(min_length=1, max_length=2500)
    translated_ms: str = Field(min_length=1, max_length=2500)
    key_phrase_original: str | None = Field(None, max_length=300)
    missing_information: list[str] = Field(default_factory=list, max_length=10)
    communication_constraints: list[str] = Field(default_factory=list, max_length=8)
    evidence: list[Evidence] = Field(default_factory=list, max_length=12)
    confidence: float | None = Field(None, ge=0, le=1)
    warnings: list[str] = Field(default_factory=list, max_length=8)


class Login(Strict):
    username: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=1, max_length=256)


class WeatherEvaluate(Strict):
    latitude: float | None = Field(None, ge=-90, le=90)
    longitude: float | None = Field(None, ge=-180, le=180)
    window_hours: int = Field(24, ge=1, le=168)

    @model_validator(mode="after")
    def paired_coordinates(self):
        if (self.latitude is None) != (self.longitude is None):
            raise ValueError("Provide both coordinates or neither.")
        return self


class Review(Strict):
    status: Literal["acknowledged", "reviewing", "dispatched", "resolved"] | None = None
    agency: Agency | None = None
    notes: str | None = Field(None, max_length=1200)
    revision: int = Field(ge=1)
