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
@app.get("/productinvoice")
def productinvoice():
    pid=101
    name="iphone"
    price=80000.00
    quantity=1
    total=quantity*price
    discount=0.0
    if total<20000:
        discount=(total*15)/100
    elif total>=20000 and total<50000:
        discount=(total*21)/100
    elif total>=50000:
        discount=(total*31)/100
    gst=(total*18)/100
    final_bill=(total-discount)+gst
    return{
        "pid":pid,
        "name":name,
        "price":price,
        "quantity":quantity,
        "discount":discount,
        "total":total,
        "gst":gst,
        "final_bill":final_bill,

    }
@app.get("/productinvoice2")
def productinvoice2(pid:int,name:str,price:float,quantity:int):
    total=(price*quantity)
    discount=0.0
    if total<20000:
        discount=(total*15)/100
    elif total>=20000 and total<50000:
        discount=(total*21)/100
    elif total>=50000:
        discount=(total*31)/100
    gst=(total*18)/100
    final_bill=(total-discount)+gst
    return{
        "pid":pid,
        "name":name,
        "price":price,
        "quantity":quantity,
        "discount":discount,
        "total":total,
        "gst":gst,
        "final_bill":final_bill,

    }

