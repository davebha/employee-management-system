from sqlalchemy import create_engine
from sqlalchemy.orm import Mapped,mapped_column,DeclarativeBase
from sqlalchemy.orm import sessionmaker


engine = create_engine(
"sqlite:///employees.db",
connect_args = {"check_same_thread":False}
)


Sessionlocal = sessionmaker(bind=engine)

class Base(DeclarativeBase):
  pass

def get_db():
    print("GET_DB()_CALL",flush=True)
    db = Sessionlocal()
    try:
        yield db
    finally:
       db.close()
    
