from sqlalchemy.orm import Mapped,mapped_column,DeclarativeBase
from database import Base

class EmployeeModel(Base):
  __tablename__ = "employees"
  id: Mapped[int] = mapped_column(primary_key=True)
  name:Mapped[str]
  email:Mapped[str]
  department:Mapped[str]
  salary:Mapped[float]