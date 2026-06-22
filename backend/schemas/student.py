from pydantic import BaseModel
from typing import Optional

class StudentProjectBase(BaseModel):
    project_name: str
    domain: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    architecture: Optional[str] = None
    tech_stack: Optional[str] = None
    github_link: Optional[str] = None

class StudentProjectCreate(StudentProjectBase):
    pass

class StudentProjectResponse(StudentProjectBase):
    id: int

    class Config:
        from_attributes = True


class ReusableComponentBase(BaseModel):
    component_name: str
    category: Optional[str] = None
    description: Optional[str] = None

class ReusableComponentCreate(ReusableComponentBase):
    pass

class ReusableComponentResponse(ReusableComponentBase):
    id: int

    class Config:
        from_attributes = True


class ReferenceArchitectureBase(BaseModel):
    name: str
    frontend: Optional[str] = None
    backend: Optional[str] = None
    database: Optional[str] = None
    deployment: Optional[str] = None

class ReferenceArchitectureCreate(ReferenceArchitectureBase):
    pass

class ReferenceArchitectureResponse(ReferenceArchitectureBase):
    id: int

    class Config:
        from_attributes = True
