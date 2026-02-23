__1️⃣ Import Section__

from passlib.context import CryptContext

👉 __passlib__ ek library hai jo passwords ko secure hash karne ke liye use hoti hai.
👉 __CryptContext__ ek object hai jo batata hai kaunsa hashing algorithm use hoga (bcrypt, sha256 etc).
___
from jose import JWTError, jwt

👉 __jose__ library JWT (JSON Web Token) banane aur verify karne ke liye use hoti hai.

__jwt__ → token encode/decode karta hai

__JWTError__ → agar token galat ho ya expire ho jaye to error handle karne ke liye
___
from datetime import datetime, timedelta

👉 Ye Python ki built-in library hai.

__datetime__ → current time lene ke liye

__timedelta__ → time add karne ke liye (jaise 1 hour baad expire karna)
___
__🔹 2️⃣ Secret Configuration__
SECRET_KEY = "secret"

👉 Ye secret string hai jo JWT sign karne ke liye use hoti hai.
⚠️ Production me kabhi bhi simple "secret" mat use karo.
Strong random key use karo.
___
ALGORITHM = "HS256"

👉 Ye batata hai kaunsa encryption algorithm use hoga.
HS256 = HMAC + SHA256
___
🔹 __3️⃣ Password Context__
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

👉 Iska matlab:

schemes=["bcrypt"] → password hash karne ke liye bcrypt use hoga

deprecated="auto" → agar future me algorithm change karein to old hash bhi support karega
___
__🔹 4️⃣ Hash Password Function__
def hash_password(password: str):

👉 Function jo plain password lega aur uska hash return karega.

return pwd_context.hash(password[:72])

👉 bcrypt maximum 72 characters tak support karta hai.
👉 Isliye password[:72] likha hai — 72 characters tak hi lega.

Example:

"mypassword123"

becomes something like:

$2b$12$8sdfhsdfhsdfh....

Hash ek random-looking string hoti hai.
___
🔹 5️⃣ Verify Password Function
def verify_password(plain, hashed):

👉 Ye function check karta hai login ke time:

plain → user ne jo password dala

hashed → database me stored password

return pwd_context.verify(plain[:72], hashed)

👉 bcrypt internally compare karta hai.
👉 Agar match ho gaya → True
👉 Nahi hua → False
___
🔹 6️⃣ Create JWT Token Function
def create_token(data: dict):

👉 Ye function JWT token banata hai.
👉 data ek dictionary hoti hai (usually user id, email etc).

Example:

{"sub": "abhishek"}
to_encode = data.copy()

👉 Original data ko modify na kare isliye copy bana li.

expire = datetime.utcnow() + timedelta(hours=1)

👉 Current time + 1 hour
👉 Token 1 hour me expire ho jayega.

to_encode.update({"exp": expire})

👉 JWT me "exp" field add kar diya
👉 Ye batata hai kab token expire hoga.

return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

👉 Ye final JWT token generate karta hai
👉 Data + Secret Key + Algorithm use karke

Example token:

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
🔥 Flow Summary
📝 Signup:

User password enter karega

hash_password() se hash banega

Hash database me store hoga

🔐 Login:

User password enter karega

verify_password() check karega

Agar correct → create_token() se JWT milega

⚠️ Important Improvement

Production me:

import os
SECRET_KEY = os.getenv("SECRET_KEY")

Aur .env file use karo.