from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel,Field
from fastapi import HTTPException,Depends
from database import Base, engine, get_db
from model import EmployeeModel
from schemas import Employee,EmployeeResponse
from sqlalchemy.orm import Session
from sqlalchemy import select
Base.metadata.create_all(bind=engine)

# class Employee(BaseModel):
#     name:str
#     email:str
#     department:str = Field(min_length=2,pattern=r"^[A-Za-z ]+$")
#     salary:float = Field(gt=0)

app = FastAPI()
app.add_middleware(CORSMiddleware
                   ,allow_origins=[
"http://localhost:5173",
"http://127.0.0.1:5173"
],
allow_methods=["*"],
allow_headers=["*"],
allow_credentials=True);
employees = [
    {
        "id": 1,
        "name": "John",
        "email": "john@example.com",
        "department": "Engineering",
        "salary": 60000
    },
    {
        "id": 2,
        "name": "David",
        "email": "david@example.com",
        "department": "Finance",
        "salary": 55000
    }
]
print("LINE 43 in main.py")

next_id = max((emp["id"] for emp in employees),default=0) +1
@app.get("/employees",response_model=list[EmployeeResponse])
def getEmployees(db:Session=Depends(get_db)):
    print('INSIDE GET EMPLOYEES',flush=True)

    try:
        employees = db.scalars(
            select(EmployeeModel)
            ).all()
    except Exception as error:
        print("DATABASE ERROR!")
        raise HTTPException(status_code=500,detail='Unable to fetch employees')
    
    print("Employees:",employees)
    return employees

@app.post("/employees",status_code=201)
def addEmployee(employee: Employee,db:Session=Depends(get_db)):
    print("Received:", employee)
    global next_id
    try:
        existing = db.scalar(
            select(EmployeeModel)
            .where(EmployeeModel.email == employee.email)
        )

        if existing:
           raise HTTPException(status_code=409,detail='Employee email already exists!')

         
        new_employee = EmployeeModel(**employee.model_dump())
        db.add(new_employee)
        # next_id += 1
        db.commit()
        db.refresh(new_employee)
        # employees.append(new_employee)
        print(type(new_employee))
        return {"id":new_employee.id,"message": "Employee created successfully"}
    except HTTPException:
        raise 
    except Exception as error:
        db.rollback()
        print(error,"String error")
        raise HTTPException(status_code=500,detail="Unable to create employee")
    
@app.put("/employees/{employeeId}")
def updateEmployee(employeeId: int, updatedEmployee: Employee):

    for index, employee in enumerate(employees):
        print(index,employee)
        if employee["id"] == employeeId:
            employees[index] = {

                "id":employeeId,
                **updatedEmployee.model_dump()
            }
            return employees[index] 

@app.delete("/employees/{employeeId}")
def deleteEmployee(employeeId: int):

    for index, employee in enumerate(employees):
        print(index,employee)
        if employee["id"] == employeeId:
            employees.pop(index)
            return {"message":"Employee deleted successfully"}



# python -m uvicorn main:app --reload
