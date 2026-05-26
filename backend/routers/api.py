from fastapi import APIRouter, Depends, HTTPException, status

from database import normalize_profile, store
from models import Match, MatchCreate, MatchStatus, Message, MessageCreate, ProfileUpdate, PublicUser, SwipeRequest, User
from routers.auth import get_current_user, public_user

router = APIRouter(prefix="/api", tags=["foundermatch"])


def compatibility_score(user_a: User, user_b: User) -> int:
    profile_a = normalize_profile(user_a.profile_data)
    profile_b = normalize_profile(user_b.profile_data)
    skills_a = {skill.lower() for skill in profile_a["skills"]}
    skills_b = {skill.lower() for skill in profile_b["skills"]}
    wants_a = {skill.lower() for skill in profile_a["looking_for"]}
    wants_b = {skill.lower() for skill in profile_b["looking_for"]}

    complement = len(skills_a & wants_b) + len(skills_b & wants_a)
    shared_goal_terms = set(profile_a["goals"].lower().split()) & set(profile_b["goals"].lower().split())
    location_bonus = 10 if profile_a["location"] and profile_a["location"] == profile_b["location"] else 0
    personality_bonus = 12 if profile_a["personality_type"] != profile_b["personality_type"] else 6
    score = 45 + complement * 12 + min(len(shared_goal_terms), 5) * 3 + location_bonus + personality_bonus
    return max(0, min(score, 100))


@router.get("/profiles", response_model=list[PublicUser])
def profiles(current_user: User = Depends(get_current_user)) -> list[PublicUser]:
    return [public_user(user) for user in store.list_profiles() if user.id != current_user.id]


@router.put("/profiles/me", response_model=PublicUser)
def update_profile(payload: ProfileUpdate, current_user: User = Depends(get_current_user)) -> PublicUser:
    current_user.profile_data = payload.profile_data
    store.save_user(current_user)
    return public_user(current_user)


@router.get("/matches/recommendations", response_model=list[Match])
def recommendations(current_user: User = Depends(get_current_user)) -> list[Match]:
    candidates = []
    for candidate in store.list_profiles():
        if candidate.id == current_user.id:
            continue
        candidates.append(Match(user1_id=current_user.id, user2_id=candidate.id, compatibility_score=compatibility_score(current_user, candidate)))
    return sorted(candidates, key=lambda item: item.compatibility_score, reverse=True)


@router.post("/matches", response_model=Match, status_code=status.HTTP_201_CREATED)
def create_match(payload: MatchCreate, current_user: User = Depends(get_current_user)) -> Match:
    if payload.user1_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot create match for another user")
    user_a = store.find_user(payload.user1_id)
    user_b = store.find_user(payload.user2_id)
    if not user_a or not user_b:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    match = Match(user1_id=user_a.id, user2_id=user_b.id, compatibility_score=compatibility_score(user_a, user_b))
    return store.save_match(match)


@router.post("/matches/swipe", response_model=Match)
def swipe(payload: SwipeRequest, current_user: User = Depends(get_current_user)) -> Match:
    if payload.user1_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot swipe for another user")
    if payload.action not in {MatchStatus.liked, MatchStatus.passed, MatchStatus.matched}:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Swipe action must be liked, passed, or matched")
    user_a = store.find_user(payload.user1_id)
    user_b = store.find_user(payload.user2_id)
    if not user_a or not user_b:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    match = Match(user1_id=user_a.id, user2_id=user_b.id, compatibility_score=compatibility_score(user_a, user_b), status=payload.action)
    return store.save_match(match)


@router.get("/matches", response_model=list[Match])
def list_matches(current_user: User = Depends(get_current_user)) -> list[Match]:
    return store.list_matches_for_user(current_user.id)


@router.post("/messages", response_model=Message, status_code=status.HTTP_201_CREATED)
def create_message(payload: MessageCreate, current_user: User = Depends(get_current_user)) -> Message:
    if payload.sender_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot send as another user")
    if not store.find_user(payload.receiver_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receiver not found")
    return store.save_message(Message(sender_id=payload.sender_id, receiver_id=payload.receiver_id, content=payload.content))


@router.get("/messages", response_model=list[Message])
def list_messages(current_user: User = Depends(get_current_user)) -> list[Message]:
    return store.list_messages_for_user(current_user.id)
