from sqlalchemy import Column,Integer,String,Float
from database import Base

# create a Model class
class User(Base):
    __tablename__="users"

    id=Column(Integer,primary_key=True,index=True)
    name=Column(String(40),nullable=False)
    email=Column(String(50),unique=True,nullable=False)
    age=Column(Integer)
    address=Column(String)
