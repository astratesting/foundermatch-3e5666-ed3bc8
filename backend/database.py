import os
from collections.abc import Iterable
from dataclasses import dataclass, field
from typing import Any

from models import Match, Message, ProfileData, User


@dataclass
class InMemoryStore:
    users: dict[str, User] = field(default_factory=dict)
    matches: dict[str, Match] = field(default_factory=dict)
    messages: dict[str, Message] = field(default_factory=dict)

    def find_user_by_email(self, email: str) -> User | None:
        normalized = email.lower()
        return next((user for user in self.users.values() if user.email.lower() == normalized), None)

    def find_user(self, user_id: str) -> User | None:
        return self.users.get(user_id)

    def save_user(self, user: User) -> User:
        self.users[user.id] = user
        return user

    def save_match(self, match: Match) -> Match:
        self.matches[match.id] = match
        return match

    def save_message(self, message: Message) -> Message:
        self.messages[message.id] = message
        return message

    def list_profiles(self) -> Iterable[User]:
        return self.users.values()

    def list_matches_for_user(self, user_id: str) -> list[Match]:
        return [match for match in self.matches.values() if user_id in {match.user1_id, match.user2_id}]

    def list_messages_for_user(self, user_id: str) -> list[Message]:
        return sorted(
            [message for message in self.messages.values() if user_id in {message.sender_id, message.receiver_id}],
            key=lambda item: item.timestamp,
        )


store = InMemoryStore()
DATABASE_URL = os.getenv("DATABASE_URL", "memory://foundermatch")


def normalize_profile(profile: ProfileData | None) -> dict[str, Any]:
    if not profile:
        return {"skills": [], "personality_type": "", "location": "", "goals": "", "looking_for": []}
    return profile.model_dump()


def seed_demo_data() -> None:
    if store.users:
        return
    demo_users = [
        User(
            email="maya@foundermatch.demo",
            hashed_password="demo",
            profile_data=ProfileData(
                name="Maya Chen",
                skills=["sales", "enterprise", "fundraising"],
                personality_type="ENFJ",
                location="Austin",
                goals="Find technical co-founder for B2B climate workflow SaaS",
                looking_for=["ai", "full-stack", "infrastructure"],
            ),
        ),
        User(
            email="noah@foundermatch.demo",
            hashed_password="demo",
            profile_data=ProfileData(
                name="Noah Kim",
                skills=["ai", "apis", "prototype"],
                personality_type="INTP",
                location="Remote",
                goals="Partner with GTM founder for workflow automation startup",
                looking_for=["sales", "marketing", "fundraising"],
            ),
        ),
        User(
            email="ari@foundermatch.demo",
            hashed_password="demo",
            profile_data=ProfileData(
                name="Ari Stone",
                skills=["design", "research", "brand"],
                personality_type="INFJ",
                location="New York",
                goals="Build design-forward fintech tools",
                looking_for=["backend", "finance", "growth"],
            ),
        ),
    ]
    for user in demo_users:
        store.save_user(user)
