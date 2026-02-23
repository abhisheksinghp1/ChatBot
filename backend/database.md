___
🔹 1️⃣ Import Section
--
from sqlalchemy import create_engine

👉 create_engine database se connection banata hai.
Ye SQLAlchemy ka main entry point hota hai.

from sqlalchemy.ext.declarative import declarative_base

👉 declarative_base() ek base class create karta hai.
Is base ko use karke hum models (tables) banate hain.

Example:

class User(Base):
from sqlalchemy.orm import sessionmaker

👉 sessionmaker database session banata hai.
Session = database se baat karne ka medium.

🔹 2️⃣ Database URL
--
DATABASE_URL = "sqlite:///./test.db"

👉 Ye database ka path hai.

Breakdown:

sqlite:///./test.db

sqlite → database type

/// → local file database

./test.db → current folder me file

Matlab:
Current project folder me test.db naam ki file banegi.

🔹 3️⃣ Engine Creation
--
engine = create_engine(
    DATABASE_URL, 
    connect_args={"check_same_thread": False}
)

👉 engine = database connection object

connect_args={"check_same_thread": False}

Ye SQLite ke liye important hai.

SQLite normally:

Ek hi thread me run karta hai

FastAPI:

Multiple threads use karta hai

Isliye:

check_same_thread=False

use karte hain taaki multi-threading allow ho.

⚠️ Ye mainly SQLite ke liye hota hai.

🔹 4️⃣ Session Creation
--
SessionLocal = sessionmaker(bind=engine)

👉 Ye session factory banata hai.

Jab bhi database operation karna ho:

db = SessionLocal()

Phir:

db.add()
db.commit()
db.query()
🔹 5️⃣ Base Class
Base = declarative_base()

👉 Ye base class hai jisse sab models inherit karenge.

Example:

class User(Base):
    __tablename__ = "users"

Yahi se table structure define hota hai.

🔥 Full Flow Samjho
DATABASE_URL → engine → session → models
Step 1:

Engine database se connect karega.

Step 2:

Session data insert/update/delete karega.

Step 3:

Base se tables create honge.

🔥 Example Use Case
# table create karna
Base.metadata.create_all(bind=engine)

Ye database me tables bana dega.

🧠 Simple Real-Life Analogy
--
Concept	Real Life Example

Engine--	Phone network

Session--	Call

Base--	Building blueprint

Model-- Actual building