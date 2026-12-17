from sqlalchemy import Column, Float, Integer, String
from database import Base


class Student(Base):
    __tablename__ = "students"

    sid = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    coursename = Column(String(100), nullable=False)
    html = Column(Integer, nullable=False)
    css = Column(Integer, nullable=False)
    javascript = Column(Integer, nullable=False)
    python = Column(Integer, nullable=False)
    react = Column(Integer, nullable=False)
    total = Column(Integer)
    avg = Column(Float)
    grade = Column(String(2))
    result = Column(String(10))