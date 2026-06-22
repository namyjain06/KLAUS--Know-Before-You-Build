from sqlalchemy import Column, Integer, String, Text
from backend.database import Base

class StudentProject(Base):
  __tablename__ = 'student_projects'

  id = Column(Integer, primary_key=True, index=True)
  project_name = Column(String(255), nullable=False, unique=True)
  domain = Column(String(255), nullable=True)
  description = Column(Text, nullable=True)
  requirements = Column(Text, nullable=True)
  architecture = Column(Text, nullable=True)
  tech_stack = Column(String(255), nullable=True)
  github_link = Column(String(255), nullable=True)


class ReusableComponent(Base):
  __tablename__ = 'reusable_components'

  id = Column(Integer, primary_key=True, index=True)
  component_name = Column(String(255), nullable=False, unique=True)
  category = Column(String(255), nullable=True)
  description = Column(Text, nullable=True)


class ReferenceArchitecture(Base):
  __tablename__ = 'reference_architectures'

  id = Column(Integer, primary_key=True, index=True)
  name = Column(String(255), nullable=False, unique=True)
  frontend = Column(String(255), nullable=True)
  backend = Column(String(255), nullable=True)
  database = Column(String(255), nullable=True)
  deployment = Column(String(255), nullable=True)
