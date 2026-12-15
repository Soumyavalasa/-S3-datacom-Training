from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

from database import engine, get_db
from schemas import createUser, userResponse
import models
import crud
# Create Database Tables
models.Base.metadata.create_all(bind=engine)

# Create FastAPI Application
app = FastAPI(
    title="USER CRUD APPLICATION",
    version="1.0.0"
)
# Test API
@app.get("/test")
def home():
    return {
        "message": "Welcome To User CRUD Application"
    }
@app.post("/save")
def saveUser(user:createUser,db:Session=Depends(get_db)):
    return crud.insertUser(user,db)
@app.get("/getOne/{id}")
def getOneRecord(id:int,db:Session=Depends(get_db)):
    return crud.getUserOneRecord(id,db)
@app.get("/getAll")
def getAll(db:Session=Depends(get_db)):
    return crud.getAllUser(db)
@app.delete("/delete/{id}")
def deleteUser(id:int,db:Session=Depends(get_db)):
    return crud.deleteUsers(id,db)

@app.put("/update/{id}",response_model=userResponse)
def update_user(id:int, user: createUser,db:Session=Depends(get_db)):
  return crud.updateUserRecord(id,user,db)
