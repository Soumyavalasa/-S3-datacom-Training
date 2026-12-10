from fastapi import FastAPI
app=FastAPI(title="My FastAPI application",
            descrioption="This is a sample FastAPI application.",
            version="1.0.0")
@app.get("/test")
def home():
    return{
        "message":"Welcome to My fastapi application"
    }
@app.get("/addition")
def addition(x:int,y:int):
    add=x+y
    return{
        f"the sum of x,y:{add}"
    }