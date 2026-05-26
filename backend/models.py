from datetime import datetime
from enum import Enum
from typing import Any
from uuid import uuid4

from pydantic import BaseModel, EmailStr, Field


class MatchStatus(str, Enum):
    pending = "pending"
    liked = "liked"
    passed = "passed"
    matched = "matched"


class ProfileData(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    skills: list[str] = Field(default_factory=list)
    personality_type: str = Field(default="", max_length=16)
    location: str = Field(default="", max_length=120)
    goals: str = Field(default="", max_length=600)
    looking_for: list[str] = Field(default_factory=list)


class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    email: EmailStr
    hashed_password: str
    profile_data: ProfileData | None = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


class PublicUser(BaseModel):
    id: str
    email: EmailStr
    profile_data: ProfileData | None
    created_at: datetime


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    profile_data: ProfileData | None = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: PublicUser


class ProfileUpdate(BaseModel):
    profile_data: ProfileData


class Match(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    user1_id: str
    user2_id: str
    compatibility_score: int = Field(ge=0, le=100)
    status: MatchStatus = MatchStatus.pending
    created_at: datetime = Field(default_factory=datetime.utcnow)


class MatchCreate(BaseModel):
    user1_id: str
    user2_id: str


class SwipeRequest(BaseModel):
    user1_id: str
    user2_id: str
    action: MatchStatus


class Message(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid4()))
    sender_id: str
    receiver_id: str
    content: str = Field(min_length=1, max_length=2000)
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class MessageCreate(BaseModel):
    sender_id: str
    receiver_id: str
    content: str = Field(min_length=1, max_length=2000)


class HealthResponse(BaseModel):
    status: str
    service: str
    timestamp: datetime
    data: dict[str, Any] = Field(default_factory=dict)
