import secrets
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_user_workspace_ids, require_role
from app.core.config import settings
from app.database.session import get_db
from app.models.user import User
from app.models.workspace import Workspace, WorkspaceMember, WorkspaceRole
from app.schemas.workspace import (
    WorkspaceCreate,
    WorkspaceInviteRequest,
    WorkspaceMemberOut,
    WorkspaceMemberRoleUpdate,
    WorkspaceOut,
)
from app.services.email_service import send_workspace_invite_email
from app.services.plans import check_member_limit
from app.services.sample_meeting import create_sample_meeting_for_workspace
from app.services.storage import delete_stored_audio

router = APIRouter(prefix="/api/v1/workspaces", tags=["workspaces"])


@router.post("", response_model=WorkspaceOut, status_code=status.HTTP_201_CREATED)
def create_workspace(
    payload: WorkspaceCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Workspace:
    workspace = Workspace(name=payload.name, owner_id=current_user.id)
    db.add(workspace)
    db.flush()

    membership = WorkspaceMember(workspace_id=workspace.id, user_id=current_user.id, role=WorkspaceRole.owner)
    db.add(membership)
    create_sample_meeting_for_workspace(db, workspace.id, current_user)
    db.commit()
    db.refresh(workspace)
    return workspace


@router.get("", response_model=list[WorkspaceOut])
def list_workspaces(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[Workspace]:
    ids = get_user_workspace_ids(current_user, db)
    if not ids:
        return []
    workspaces = db.query(Workspace).filter(Workspace.id.in_(ids)).all()
    changed = False
    for ws in workspaces:
        if not ws.invite_code:
            ws.invite_code = secrets.token_urlsafe(9)
            changed = True
    if changed:
        db.commit()
    return workspaces


@router.post(
    "/{workspace_id}/invite",
    response_model=WorkspaceMemberOut,
    status_code=status.HTTP_201_CREATED,
)
def invite_member(
    workspace_id: uuid.UUID,
    payload: WorkspaceInviteRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    _membership=Depends(require_role(WorkspaceRole.owner, WorkspaceRole.admin)),
) -> WorkspaceMemberOut:
    workspace = db.get(Workspace, workspace_id)
    if workspace is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")
    check_member_limit(db, workspace)

    if not workspace.invite_code:
        workspace.invite_code = secrets.token_urlsafe(9)
        db.flush()

    invite_url = f"{settings.APP_BASE_URL.rstrip('/')}/join/{workspace.invite_code}"
    invitee = db.query(User).filter(User.email == payload.email).first()
    if invitee is None:
        send_workspace_invite_email(
            to_email=payload.email,
            workspace_name=workspace.name,
            inviter_name=current_user.name,
            invite_url=invite_url,
        )
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=(
                "No registered user with that email yet. We sent them a join link (or copy your 1-click invite link in Team)."
            ),
        )

    existing = db.get(WorkspaceMember, (workspace_id, invitee.id))
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User is already a member")

    member = WorkspaceMember(workspace_id=workspace_id, user_id=invitee.id, role=payload.role)
    db.add(member)
    db.commit()

    send_workspace_invite_email(
        to_email=invitee.email,
        workspace_name=workspace.name,
        inviter_name=current_user.name,
        invite_url=f"{settings.APP_BASE_URL.rstrip('/')}/app?workspace_id={workspace.id}",
    )

    return WorkspaceMemberOut(
        user_id=invitee.id, role=member.role, name=invitee.name, email=invitee.email, avatar_url=invitee.avatar_url
    )


@router.post("/{workspace_id}/invite-link")
def rotate_invite_link(
    workspace_id: uuid.UUID,
    rotate: bool = False,
    db: Session = Depends(get_db),
    _membership=Depends(require_role(WorkspaceRole.owner, WorkspaceRole.admin)),
):
    workspace = db.get(Workspace, workspace_id)
    if workspace is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")
    if rotate or not workspace.invite_code:
        workspace.invite_code = secrets.token_urlsafe(9)
        db.commit()
        db.refresh(workspace)
    invite_url = f"{settings.APP_BASE_URL.rstrip('/')}/join/{workspace.invite_code}"
    return {"invite_code": workspace.invite_code, "invite_url": invite_url}


@router.post("/join/{invite_code}", response_model=WorkspaceOut)
def join_workspace_by_invite_code(
    invite_code: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Workspace:
    workspace = db.query(Workspace).filter(Workspace.invite_code == invite_code).first()
    if workspace is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Invalid or expired workspace invite link")

    existing = db.get(WorkspaceMember, (workspace.id, current_user.id))
    if existing:
        return workspace

    check_member_limit(db, workspace)
    db.add(WorkspaceMember(workspace_id=workspace.id, user_id=current_user.id, role=WorkspaceRole.member))
    db.commit()
    db.refresh(workspace)
    return workspace


@router.get("/{workspace_id}/members", response_model=list[WorkspaceMemberOut])
def list_members(
    workspace_id: uuid.UUID,
    db: Session = Depends(get_db),
    _membership=Depends(require_role(WorkspaceRole.owner, WorkspaceRole.admin, WorkspaceRole.member)),
) -> list[WorkspaceMemberOut]:
    rows = (
        db.query(WorkspaceMember, User)
        .join(User, User.id == WorkspaceMember.user_id)
        .filter(WorkspaceMember.workspace_id == workspace_id)
        .all()
    )
    return [
        WorkspaceMemberOut(user_id=u.id, role=m.role, name=u.name, email=u.email, avatar_url=u.avatar_url)
        for m, u in rows
    ]


@router.patch("/{workspace_id}/members/{user_id}", response_model=WorkspaceMemberOut)
def update_member_role(
    workspace_id: uuid.UUID,
    user_id: uuid.UUID,
    payload: WorkspaceMemberRoleUpdate,
    db: Session = Depends(get_db),
    _membership=Depends(require_role(WorkspaceRole.owner, WorkspaceRole.admin)),
) -> WorkspaceMemberOut:
    member = db.get(WorkspaceMember, (workspace_id, user_id))
    if member is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Member not found")

    member.role = payload.role
    db.commit()

    user = db.get(User, user_id)
    return WorkspaceMemberOut(user_id=user.id, role=member.role, name=user.name, email=user.email, avatar_url=user.avatar_url)


@router.delete("/{workspace_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_workspace(
    workspace_id: uuid.UUID,
    db: Session = Depends(get_db),
    _membership=Depends(require_role(WorkspaceRole.owner)),
):
    """Deletes a workspace, its meetings, audio recordings, and member associations. Restricted to workspace owner."""
    workspace = db.get(Workspace, workspace_id)
    if workspace is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")

    # Clean up stored audio files (S3/R2 or local disk) for meetings in this workspace
    for meeting in workspace.meetings:
        delete_stored_audio(meeting.audio_url)

    db.delete(workspace)
    db.commit()
    return None

