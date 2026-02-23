# 🔹 1️⃣ Imports

```
fromsqlalchemyimportColumn,Integer,String
```

👉 `Column` → table ka column banane ke liye

👉 `Integer` → number type

👉 `String` → text type

---

```
fromdatabaseimportBase
```

👉 `Base` wo base class hai jo tumne `database.py` me banaya tha:

```
Base=declarative_base()
```

Isse tumhara model actual database table ban sakta hai.

---

# 🔹 2️⃣ Model Class

```
classUser(Base):
```

👉 `User` ek Python class hai

👉 Ye `Base` se inherit kar raha hai

Matlab:

Ye class database table me convert hogi.

---

# 🔹 3️⃣ Table Name

```
__tablename__="users"
```

👉 Database me table ka naam hoga:

```
users
```

Agar ye line nahi likhte to SQLAlchemy default naam use karta.

---

# 🔹 4️⃣ ID Column

```
id=Column(Integer,primary_key=True,index=True)
```

Breakdown:

- `Integer` → number type
- `primary_key=True` → ye main unique identifier hai
- `index=True` → fast search ke liye index banega

Database me ye kuch aisa banega:

id

---

1

---

2

---

Ye automatically auto-increment hoga.

---

# 🔹 5️⃣ Username Column

```
username=Column(String,unique=True)
```

- `String` → text field
- `unique=True` → same username dobara nahi aa sakta

Agar koi same username se signup kare → error aayega.

---

# 🔹 6️⃣ Password Column

```
password=Column(String)
```

👉 Isme hashed password store hoga.

Important:

Yaha plain password kabhi store nahi hota.

Hamesha hashed value store hoti hai.

Example stored value:

```
$2b$12$Xdfhskdjhskdjhskdj...
```

---

# 🔥 Database Table Structure

Ye model database me table aisa banayega:

| id | username | password |
| --- | --- | --- |
| 1 | abhishek | hashed_value |

---

# 🔥 Flow Samjho

Signup ke time:

1. Password hash hota hai
2. User object banta hai
3. Ye table me insert hota hai

---

# 🧠 Real Life Analogy

| Concept | Real Life |
| --- | --- |
| Class | Form template |
| Column | Form field |
| Row | Filled form |
| Primary Key | Roll number |

---

# ⚡ Small Improvement (Professional Way)

Better version:

```
username=Column(String(50),unique=True,nullable=False)
password=Column(String(255),nullable=False)
```

- `nullable=False` → empty value allowed nahi
- Length define karna best practice hai