from pydantic import BaseModel

from app.models.task import TaskPriority, TaskStatus


class TaskUpdateRequest(BaseModel):
    status: TaskStatus | None = None
    priority: TaskPriority | None = None
    due_date: str | None = None
    assignee_name: str | None = None
