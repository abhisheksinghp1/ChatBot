# 🔹 1️⃣ Imports

```
fromfastapiimportFastAPI,Depends,HTTPException
```

- `FastAPI` → app banane ke liye
- `Depends` → dependency injection (jaise database session)
- `HTTPException` → error return karne ke liye

---

```
fromfastapi.middleware.corsimportCORSMiddleware
```

👉 Frontend (React etc.) ko backend access dene ke liye CORS middleware.

---

```
fromsqlalchemy.ormimportSession
```

👉 Database session type define karne ke liye.

---

```
fromdatabaseimportengine,Base,SessionLocal
```

Tumhari `database.py` file se:

- `engine` → database connection
- `Base` → models ka base class
- `SessionLocal` → database session factory

---

```
importmodels,schemas,auth
```

- `models` → database tables
- `schemas` → request/response validation
- `auth` → password hashing + JWT

---

```
fromchatbotimportchatbot_response
```

👉 Chatbot logic import kiya.

---

# 🔹 2️⃣ Create Tables

```
Base.metadata.create_all(bind=engine)
```

👉 Agar tables exist nahi karti to create kar dega.

👉 Ye SQLAlchemy models ko actual database tables me convert karta hai.

---

# 🔹 3️⃣ FastAPI App Create

```
app=FastAPI()
```

👉 Yahi tumhara main application object hai.

---

# 🔹 4️⃣ CORS Middleware

```
app.add_middleware(
CORSMiddleware,
```

Middleware add kar rahe ho.

---

```
allow_origins=["http://localhost:3000"],
```

👉 Sirf React app (localhost:3000) ko allow kar rahe ho.

---

```
allow_credentials=True,
```

👉 Cookies / auth headers allow karega.

---

```
allow_methods=["*"],
allow_headers=["*"],
)
```

👉 Sab HTTP methods aur headers allow hain.

---

# 🔹 5️⃣ Database Dependency Function

```
defget_db():
```

👉 Ye function database session provide karega.

---

```
db=SessionLocal()
```

👉 New database session create.

---

```
try:
yielddb
```

👉 `yield` dependency injection me use hota hai.

👉 Route ko database session deta hai.

---

```
finally:
db.close()
```

👉 Request khatam hone ke baad session close.

---

# 🔹 6️⃣ Signup Route

```
@app.post("/signup")
```

👉 POST request for signup.

---

```
defsignup(user:schemas.UserCreate,db:Session=Depends(get_db)):
```

- `user` → request body (validated by schema)
- `db` → database session automatically milega

---

```
existing_user=db.query(models.User).filter(models.User.username==user.username).first()
```

👉 Check kar rahe ho kya username already exist karta hai.

---

```
ifexisting_user:
raiseHTTPException(status_code=400,detail="Username already exists")
```

👉 Agar mil gaya → error throw.

---

```
hashed=auth.hash_password(user.password)
```

👉 Password ko secure hash bana diya.

---

```
db_user=models.User(username=user.username,password=hashed)
```

👉 User object create.

---

```
db.add(db_user)
db.commit()
```

👉 Database me save.

---

```
return {"message":"User created"}
```

👉 Success response.

---

# 🔹 7️⃣ Login Route

```
@app.post("/login")
```

👉 Login endpoint.

---

```
db_user=db.query(models.User).filter(models.User.username==user.username).first()
```

👉 Username database me search.

---

```
ifnotdb_userornotauth.verify_password(user.password,db_user.password):
```

👉 Check:

- User exist karta hai?
- Password match karta hai?

---

```
raiseHTTPException(status_code=400,detail="Invalid credentials")
```

👉 Agar galat → error.

---

```
token=auth.create_token({"sub":user.username})
```

👉 JWT token create.

`"sub"` = subject (usually username or user id)

---

```
return {"access_token":token}
```

👉 Token return kar diya.

---

# 🔹 8️⃣ Chat Route

```
@app.post("/chat")
```

👉 Chat endpoint.

---

```
defchat(chat:schemas.ChatRequest):
```

👉 Request body me message aayega.

---

```
response=chatbot_response(chat.message)
```

👉 Chatbot function ko message diya.

---

```
return {"response":response}
```

👉 Chatbot ka reply return.

---

# 🔥 Complete Flow Samjho

### Signup:

User → password hash → save to DB

### Login:

User → verify password → generate JWT

### Chat:

User → message → chatbot → response

---

# 🧠 Important Improvement

Abhi `/chat` protected nahi hai.

Koi bhi use kar sakta hai.

Professional version me:

```
@app.post("/chat")
defchat(chat:schemas.ChatRequest,user=Depends(get_current_user)):
```

JWT verify karke chat allow karte hain.

---