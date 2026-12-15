
from database import create_engine
from models import User
from schemas import createUser,userResponse
from sqlalchemy.orm import Session


def insertUser(user:createUser,db:Session):
    new_user=User(
        name=user.name,
        email=user.email,
        age=user.age,
        address=user.address

    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user
def getUserOneRecord(id:int,db:Session):
    get = db.query(User).filter(User.id == id).first()
    return get
def getAllUser(db:Session):
    return db.query(User).all()

def deleteUsers(id:int,db:Session):
    user = db.query(User).filter(User.id == id).first()
    if user:
        db.delete(user)
        db.commit()
        return True
    return False
def updateUserRecord(id: int, user: createUser, db: Session):

    # Step 1: Find existing user
    old_user = db.query(User).filter(User.id == id).first()

    # Step 2: Check user availability
    if old_user is None:
        return None

    # Step 3: Update user details
    old_user.name = user.name
    old_user.email = user.email
    old_user.age = user.age
    old_user.address = user.address

    # Step 4: Save changes
    db.commit()

    # Step 5: Refresh updated record
    db.refresh(old_user)

    # Step 6: Return updated record
    return old_user

