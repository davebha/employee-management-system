from pydantic import BaseModel, Field,ConfigDict

class Employee(BaseModel):

    name:str
    email:str
    department:str = Field(min_length=2,pattern=r"^[A-Za-z ]+$")
    salary:float = Field(gt=0)

class EmployeeResponse(Employee):
    id:int
    model_config=ConfigDict(from_attributes=True)
    




