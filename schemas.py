from pydantic import BaseModel

class createUser(BaseModel):
    name:str
    email:str
    age:int
    address:str
class userResponse(BaseModel):
    id:int
    name:str
    email:str
    age:int
    address:str