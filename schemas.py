from pydantic import BaseModel


class createStudent(BaseModel):
    sid: int
    name: str
    coursename: str
    html: int
    css: int
    javascript: int
    python: int
    react: int


class studentResponse(createStudent):
    total: int
    avg: float
    grade: str
    result: str

    class Config:
        from_attributes = True