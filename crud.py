from sqlalchemy.orm import Session
from models import Student
from schemas import createStudent


def insertStudent(student: createStudent, db: Session):
    marks = [student.html, student.css, student.javascript, student.python, student.react]
    total = sum(marks)
    avg = total / len(marks)

    if avg >= 70:
        grade = "A"
    elif avg >= 60:
        grade = "B"
    elif avg >= 50:
        grade = "C"
    else:
        grade = "D"

    result = "PASS" if min(marks) >= 35 else "FAIL"

    new_student = Student(
        **student.model_dump(),
        total=total,
        avg=avg,
        grade=grade,
        result=result,
    )
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student


def getOneStudent(id: int, db: Session):
    return db.query(Student).filter(Student.sid == id).first()

def getAllstudents(db:Session):
    return db.query(Student).all()

def delete_student(db: Session,id: int):
    db_student = db.query(Student).filter(Student.sid == id).first()
    if db_student:
        db.delete(db_student)
        db.commit()
        return True
    return False

def update_student(db: Session, id: int, student: createStudent):
    # Find existing product
    db_student = db.query(Student).filter(Student.sid == id).first()
    if db_student:
        marks = [student.html, student.css, student.javascript, student.python, student.react]
        total = sum(marks)
        avg = total / len(marks)
        
        if avg >= 70:
                grade = "A"
        elif avg >= 60:
                grade = "B"
        elif avg >= 50:
                grade = "C"
        else:
                grade = "D"
        
        result = "PASS" if min(marks) >= 35 else "FAIL"

        db_student.sid=student.sid
        db_student.name=student.name
        db_student.coursename=student.coursename
        db_student.html=student.html
        db_student.css=student.css
        db_student.javascript=student.javascript
        db_student.python=student.python
        db_student.react=student.react
        db_student.total=total
        db_student.avg=avg
        db_student.grade=grade
        db_student.result=result

        db.commit()
        db.refresh(db_student)
        return db_student
        