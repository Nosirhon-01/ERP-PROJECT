# Complete Authentication & CRUD Testing Guide - SUPERADMIN

## Quick Start Authentication

### Test SUPERADMIN Credentials
```
Email: test@example.com
Password: shaftoli
Role: SUPERADMIN
```

---

## Step 1: Authenticate and Get JWT Token

### Using Swagger UI (Recommended)

1. Go to: `http://localhost:3000/api/docs`
2. Find the **Auth** section
3. Click on: `POST /auth/login`
4. Click the **Try it out** button
5. Fill in the request body:

```json
{
  "email": "test@example.com",
  "password": "shaftoli"
}
```

6. Click **Execute**
7. Copy the `token` from the response

---

### Using cURL Command

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "shaftoli"
  }'
```

**Expected Response:**
```json
{
  "id": 1,
  "email": "test@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwicm9sZSI6IlNVUEVSQURNSU4iLCJpYXQiOjE3MzY3Nzc5NDIsImV4cCI6MTczNjc4MTU0Mn0.abc123..."
}
```

---

### Using Postman

1. **Create a new request**
   - Method: `POST`
   - URL: `http://localhost:3000/auth/login`

2. **Headers tab:**
   ```
   Content-Type: application/json
   ```

3. **Body tab (raw JSON):**
   ```json
   {
     "email": "test@example.com",
     "password": "shaftoli"
   }
   ```

4. **Click Send**

5. **Copy the token value** from the response

---

## Step 2: Authorize in Swagger UI

### Method 1: Using Authorize Button (Easiest)

1. In Swagger UI (`http://localhost:3000/api/docs`)
2. Click the **🔒 Authorize** button (top right)
3. In the modal, paste your token:
   ```
   Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwicm9sZSI6IlNVUEVSQURNSU4iLCJpYXQiOjE3MzY3Nzc5NDIsImV4cCI6MTczNjc4MTU0Mn0.abc123...
   ```
4. Click **Authorize**
5. Click **Close**
6. Now all API calls will automatically include the token!

### Method 2: Manual Header in Each Request

If you prefer, add this header to each request:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwicm9sZSI6IlNVUEVSQURNSU4iLCJpYXQiOjE3MzY3Nzc5NDIsImV4cCI6MTczNjc4MTU0Mn0.abc123...
```

---

## Step 3: Test CRUD Operations

### Prerequisites (Create these first via other endpoints if they don't exist)

You need:
- At least 1 Course (id = 1)
- At least 1 Teacher (id = 1)
- At least 1 Room (id = 1)
- At least 1 Group (id = 1)
- At least 1 Student (id = 5)

---

## Complete CRUD Examples for All 4 New APIs

---

## API 1: LESSONS

### 1️⃣ CREATE A LESSON

**Endpoint:** `POST /lessons`

**Request Body:**
```json
{
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "Introduction to JavaScript",
  "description": "Learn the basics of JavaScript including variables, functions, and ES6 syntax"
}
```

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
```

**cURL Command:**
```bash
curl -X POST http://localhost:3000/lessons \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "group_id": 1,
    "teacher_id": 1,
    "user_id": 1,
    "topic": "Introduction to JavaScript",
    "description": "Learn the basics of JavaScript"
  }'
```

**Expected Response (201):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "Introduction to JavaScript",
  "description": "Learn the basics of JavaScript including variables, functions, and ES6 syntax",
  "status": "active",
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:30:00.000Z",
  "group": {
    "id": 1,
    "name": "Group A",
    ...
  },
  "teachers": {
    "id": 1,
    "first_name": "Ahmed",
    ...
  },
  "users": {
    "id": 1,
    "email": "test@example.com",
    ...
  },
  "attendances": [],
  "homework": []
}
```

---

### 2️⃣ GET ALL LESSONS

**Endpoint:** `GET /lessons`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/lessons \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response (200):**
```json
[
  {
    "id": 1,
    "group_id": 1,
    "teacher_id": 1,
    "user_id": 1,
    "topic": "Introduction to JavaScript",
    "description": "Learn the basics of JavaScript",
    "status": "active",
    "created_at": "2026-02-19T15:30:00.000Z",
    "update_at": "2026-02-19T15:30:00.000Z",
    ...
  }
]
```

---

### 3️⃣ GET LESSON BY ID

**Endpoint:** `GET /lessons/1`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/lessons/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "Introduction to JavaScript",
  "status": "active",
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:30:00.000Z"
}
```

---

### 4️⃣ UPDATE LESSON

**Endpoint:** `PUT /lessons/1`

**Request Body:**
```json
{
  "topic": "Advanced JavaScript - Async/Await",
  "description": "Master asynchronous programming with async/await and Promises",
  "status": "active"
}
```

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/lessons/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Advanced JavaScript - Async/Await",
    "description": "Master asynchronous programming",
    "status": "active"
  }'
```

**Expected Response (200):**
```json
{
  "id": 1,
  "topic": "Advanced JavaScript - Async/Await",
  "description": "Master asynchronous programming with async/await and Promises",
  "status": "active",
  "update_at": "2026-02-19T15:35:00.000Z"
}
```

---

### 5️⃣ DELETE LESSON

**Endpoint:** `DELETE /lessons/1`

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/lessons/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "Advanced JavaScript - Async/Await",
  "status": "active",
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:35:00.000Z"
}
```

---

## API 2: ATTENDANCE

### 1️⃣ CREATE ATTENDANCE

**Endpoint:** `POST /attendance`

**Request Body:**
```json
{
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": true
}
```

**cURL Command:**
```bash
curl -X POST http://localhost:3000/attendance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "teacher_id": 1,
    "user_id": 1,
    "lesson_id": 1,
    "student_id": 5,
    "isPresent": true
  }'
```

**Expected Response (201):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": true,
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:30:00.000Z",
  "lesson": {...},
  "teachers": {...},
  "users": {...},
  "students": {...}
}
```

---

### 2️⃣ GET ALL ATTENDANCE

**Endpoint:** `GET /attendance`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/attendance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 3️⃣ GET ATTENDANCE BY ID

**Endpoint:** `GET /attendance/1`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/attendance/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 4️⃣ UPDATE ATTENDANCE

**Endpoint:** `PUT /attendance/1`

**Request Body:**
```json
{
  "isPresent": false
}
```

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/attendance/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"isPresent": false}'
```

---

### 5️⃣ DELETE ATTENDANCE

**Endpoint:** `DELETE /attendance/1`

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/attendance/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## API 3: HOMEWORK

### 1️⃣ CREATE HOMEWORK

**Endpoint:** `POST /homework`

**Request Body:**
```json
{
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "Build a Calculator App",
  "file": "calculator_assignment.pdf"
}
```

**cURL Command:**
```bash
curl -X POST http://localhost:3000/homework \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "teacher_id": 1,
    "user_id": 1,
    "lesson_id": 1,
    "group_id": 1,
    "title": "Build a Calculator App",
    "file": "calculator_assignment.pdf"
  }'
```

**Expected Response (201):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "Build a Calculator App",
  "file": "calculator_assignment.pdf",
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:30:00.000Z"
}
```

---

### 2️⃣ GET ALL HOMEWORK

**Endpoint:** `GET /homework`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/homework \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 3️⃣ GET HOMEWORK BY ID

**Endpoint:** `GET /homework/1`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/homework/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 4️⃣ UPDATE HOMEWORK

**Endpoint:** `PUT /homework/1`

**Request Body:**
```json
{
  "title": "Build a Calculator App - Updated",
  "file": "calculator_assignment_v2.pdf"
}
```

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/homework/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build a Calculator App - Updated",
    "file": "calculator_assignment_v2.pdf"
  }'
```

---

### 5️⃣ DELETE HOMEWORK

**Endpoint:** `DELETE /homework/1`

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/homework/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## API 4: HOMEWORK ANSWER STUDENT

### 1️⃣ CREATE HOMEWORK ANSWER

**Endpoint:** `POST /homework-answer-student`

**Request Body:**
```json
{
  "student_id": 5,
  "homework_id": 1,
  "title": "My Calculator App Solution",
  "file": "my_calculator_solution.js"
}
```

**cURL Command:**
```bash
curl -X POST http://localhost:3000/homework-answer-student \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": 5,
    "homework_id": 1,
    "title": "My Calculator App Solution",
    "file": "my_calculator_solution.js"
  }'
```

**Expected Response (201):**
```json
{
  "id": 1,
  "student_id": 5,
  "homework_id": 1,
  "title": "My Calculator App Solution",
  "file": "my_calculator_solution.js",
  "created_at": "2026-02-19T15:30:00.000Z",
  "update_at": "2026-02-19T15:30:00.000Z"
}
```

---

### 2️⃣ GET ALL HOMEWORK ANSWERS

**Endpoint:** `GET /homework-answer-student`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/homework-answer-student \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 3️⃣ GET HOMEWORK ANSWER BY ID

**Endpoint:** `GET /homework-answer-student/1`

**cURL Command:**
```bash
curl -X GET http://localhost:3000/homework-answer-student/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 4️⃣ UPDATE HOMEWORK ANSWER

**Endpoint:** `PUT /homework-answer-student/1`

**Request Body:**
```json
{
  "title": "My Calculator App Solution - Final",
  "file": "my_calculator_solution_final.js"
}
```

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/homework-answer-student/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Calculator App Solution - Final",
    "file": "my_calculator_solution_final.js"
  }'
```

---

### 5️⃣ DELETE HOMEWORK ANSWER

**Endpoint:** `DELETE /homework-answer-student/1`

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/homework-answer-student/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Complete Testing Flow in PowerShell

```powershell
# Save this as test.ps1

# Step 1: Authenticate and get token
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","password":"shaftoli"}'

$token = $loginResponse.token
Write-Host "✅ Token received: $($token.Substring(0, 50))..."

# Step 2: Create a Lesson
$lessonResponse = Invoke-RestMethod -Uri "http://localhost:3000/lessons" `
  -Method Post `
  -Headers @{"Authorization" = "Bearer $token"; "Content-Type" = "application/json"} `
  -Body @{
    group_id = 1
    teacher_id = 1
    user_id = 1
    topic = "JavaScript Basics"
    description = "Learn JavaScript fundamentals"
  } | ConvertTo-Json

Write-Host "✅ Lesson created: $lessonResponse"

# Step 3: Get all lessons
$allLessons = Invoke-RestMethod -Uri "http://localhost:3000/lessons" `
  -Method Get `
  -Headers @{"Authorization" = "Bearer $token"}

Write-Host "✅ Total lessons: $($allLessons.Count)"

# Step 4: Create Attendance
$attendanceResponse = Invoke-RestMethod -Uri "http://localhost:3000/attendance" `
  -Method Post `
  -Headers @{"Authorization" = "Bearer $token"; "Content-Type" = "application/json"} `
  -Body @{
    teacher_id = 1
    user_id = 1
    lesson_id = 1
    student_id = 5
    isPresent = $true
  } | ConvertTo-Json

Write-Host "✅ Attendance created: $attendanceResponse"

# Step 5: Create Homework
$homeworkResponse = Invoke-RestMethod -Uri "http://localhost:3000/homework" `
  -Method Post `
  -Headers @{"Authorization" = "Bearer $token"; "Content-Type" = "application/json"} `
  -Body @{
    teacher_id = 1
    user_id = 1
    lesson_id = 1
    group_id = 1
    title = "JavaScript Assignment"
    file = "assignment.pdf"
  } | ConvertTo-Json

Write-Host "✅ Homework created: $homeworkResponse"

# Step 6: Create Homework Answer
$answerResponse = Invoke-RestMethod -Uri "http://localhost:3000/homework-answer-student" `
  -Method Post `
  -Headers @{"Authorization" = "Bearer $token"; "Content-Type" = "application/json"} `
  -Body @{
    student_id = 5
    homework_id = 1
    title = "My Solution"
    file = "solution.js"
  } | ConvertTo-Json

Write-Host "✅ Homework Answer created: $answerResponse"
```

**Run it:**
```powershell
powershell -ExecutionPolicy Bypass -File test.ps1
```

---

## Troubleshooting

### ❌ 401 Unauthorized
**Problem:** Token is missing or invalid
**Solution:** 
- Copy the token from login response
- Add it to the header: `Authorization: Bearer TOKEN_HERE`
- Make sure token hasn't expired

### ❌ 403 Forbidden
**Problem:** User is not SUPERADMIN
**Solution:**
- Use email: `test@example.com`
- Use password: `shaftoli`
- This account has SUPERADMIN role

### ❌ 400 Bad Request
**Problem:** Missing required fields
**Solution:**
- Check all required fields are included
- Validate field types (numbers vs strings)
- Ensure foreign keys (group_id, teacher_id, etc.) exist

### ❌ 404 Not Found
**Problem:** Resource doesn't exist
**Solution:**
- Use correct resource ID
- Make sure the resource was created first
- Check the dependency chain
