from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from database import Base, engine, get_db
from schemas import createStudent, studentResponse
import models                            # here, with the imports
import crud

Base.metadata.create_all(bind=engine)    # here, after the imports

app = FastAPI(title="Student API")



@app.get("/test")
def home():
    return {"message": "Welcome to student fastapi"}


@app.post("/save", response_model=studentResponse)
def saveStudent(student: createStudent, db: Session = Depends(get_db)):
    if crud.getOneStudent(student.sid, db):
        raise HTTPException(status_code=400, detail="Student ID already exists")
    return crud.insertStudent(student, db)


@app.get("/getOne/{id}", response_model=studentResponse)
def getOne(id: int, db: Session = Depends(get_db)):
    student = crud.getOneStudent(id, db)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@app.get("/getAll",response_model=list[studentResponse])
def getAll(db:Session=Depends(get_db)):
    return crud.getAllstudents(db)

@app.delete("/delete/{id}")
def delete_student(id: int,db: Session = Depends(get_db)):
    result = crud.delete_student(db,id)
    if not result:
        raise HTTPException(
            status_code=404,
            detail="student not found"
        )
    return {
        "message": "student deleted successfully"

    }

@app.put("/update/{id}",response_model=studentResponse)
def updatestudent(id:int,student:createStudent,db:Session=Depends(get_db)):
    updatedstudent=crud.update_student(db,id,student)
    if not updatestudent:
        raise HTTPException(
                    status_code=404,
                    detail="Product not found"
        )
    return updatedstudent