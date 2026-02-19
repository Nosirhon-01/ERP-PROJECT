# Swagger CRUD Testing Guide - Educational CRM

## Setup
1. Start the application: `npm start`
2. Navigate to Swagger UI: `http://localhost:3000/api/docs`
3. Authenticate as SUPERADMIN by clicking "Authorize" and entering your JWT token

---

## LESSONS API

### 1. CREATE LESSON (POST /lessons)
**Request Body:**
```json
{
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "JavaScript Fundamentals",
  "description": "Introduction to JavaScript basics and ES6 features"
}
```

**Expected Response (201):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "JavaScript Fundamentals",
  "description": "Introduction to JavaScript basics and ES6 features",
  "status": "active",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z",
  "group": {...},
  "teachers": {...},
  "users": {...},
  "attendances": [],
  "homework": []
}
```

---

### 2. GET ALL LESSONS (GET /lessons)
**No Request Body Required**

**Expected Response (200):**
```json
[
  {
    "id": 1,
    "group_id": 1,
    "teacher_id": 1,
    "user_id": 1,
    "topic": "JavaScript Fundamentals",
    "description": "Introduction to JavaScript basics and ES6 features",
    "status": "active",
    "created_at": "2026-02-19T10:30:00.000Z",
    "update_at": "2026-02-19T10:30:00.000Z",
    "group": {...},
    "teachers": {...},
    "users": {...},
    "attendances": [],
    "homework": []
  }
]
```

---

### 3. GET LESSON BY ID (GET /lessons/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "JavaScript Fundamentals",
  "description": "Introduction to JavaScript basics and ES6 features",
  "status": "active",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z",
  "group": {...},
  "teachers": {...},
  "users": {...},
  "attendances": [],
  "homework": []
}
```

---

### 4. UPDATE LESSON (PUT /lessons/{id})
**Path Parameter:** `id = 1`

**Request Body:**
```json
{
  "topic": "Advanced JavaScript - Async/Await",
  "description": "Deep dive into async/await patterns and Promises",
  "status": "active"
}
```

**Expected Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "Advanced JavaScript - Async/Await",
  "description": "Deep dive into async/await patterns and Promises",
  "status": "active",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:35:00.000Z"
}
```

---

### 5. DELETE LESSON (DELETE /lessons/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "topic": "JavaScript Fundamentals",
  "description": "Introduction to JavaScript basics and ES6 features",
  "status": "active",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

## ATTENDANCE API

### 1. CREATE ATTENDANCE (POST /attendance)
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

**Expected Response (201):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": true,
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z",
  "lesson": {...},
  "teachers": {...},
  "users": {...},
  "students": {...}
}
```

---

### 2. GET ALL ATTENDANCE RECORDS (GET /attendance)
**No Request Body Required**

**Expected Response (200):**
```json
[
  {
    "id": 1,
    "teacher_id": 1,
    "user_id": 1,
    "lesson_id": 1,
    "student_id": 5,
    "isPresent": true,
    "created_at": "2026-02-19T10:30:00.000Z",
    "update_at": "2026-02-19T10:30:00.000Z",
    "lesson": {...},
    "teachers": {...},
    "users": {...},
    "students": {...}
  }
]
```

---

### 3. GET ATTENDANCE BY ID (GET /attendance/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": true,
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

### 4. UPDATE ATTENDANCE (PUT /attendance/{id})
**Path Parameter:** `id = 1`

**Request Body:**
```json
{
  "isPresent": false
}
```

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": false,
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:35:00.000Z"
}
```

---

### 5. DELETE ATTENDANCE (DELETE /attendance/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "student_id": 5,
  "isPresent": true,
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

## HOMEWORK API

### 1. CREATE HOMEWORK (POST /homework)
**Request Body:**
```json
{
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "JavaScript Assignment #1",
  "file": "homework_assignment_1.pdf"
}
```

**Expected Response (201):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "JavaScript Assignment #1",
  "file": "homework_assignment_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z",
  "lesson": {...},
  "teachers": {...},
  "users": {...},
  "groups": {...},
  "homeworkAnswerStudents": []
}
```

---

### 2. GET ALL HOMEWORK (GET /homework)
**No Request Body Required**

**Expected Response (200):**
```json
[
  {
    "id": 1,
    "teacher_id": 1,
    "user_id": 1,
    "lesson_id": 1,
    "group_id": 1,
    "title": "JavaScript Assignment #1",
    "file": "homework_assignment_1.pdf",
    "created_at": "2026-02-19T10:30:00.000Z",
    "update_at": "2026-02-19T10:30:00.000Z",
    "lesson": {...},
    "teachers": {...},
    "users": {...},
    "groups": {...},
    "homeworkAnswerStudents": []
  }
]
```

---

### 3. GET HOMEWORK BY ID (GET /homework/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "JavaScript Assignment #1",
  "file": "homework_assignment_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

### 4. UPDATE HOMEWORK (PUT /homework/{id})
**Path Parameter:** `id = 1`

**Request Body:**
```json
{
  "title": "JavaScript Assignment #1 - Updated",
  "file": "homework_assignment_1_v2.pdf"
}
```

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "JavaScript Assignment #1 - Updated",
  "file": "homework_assignment_1_v2.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:35:00.000Z"
}
```

---

### 5. DELETE HOMEWORK (DELETE /homework/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "teacher_id": 1,
  "user_id": 1,
  "lesson_id": 1,
  "group_id": 1,
  "title": "JavaScript Assignment #1",
  "file": "homework_assignment_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

## HOMEWORK ANSWER STUDENT API

### 1. CREATE HOMEWORK ANSWER (POST /homework-answer-student)
**Request Body:**
```json
{
  "student_id": 5,
  "homework_id": 1,
  "title": "My JavaScript Assignment #1 Answer",
  "file": "student_answer_1.pdf"
}
```

**Expected Response (201):**
```json
{
  "id": 1,
  "student_id": 5,
  "homework_id": 1,
  "title": "My JavaScript Assignment #1 Answer",
  "file": "student_answer_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z",
  "students": {...},
  "homework": {...},
  "homeworkResults": []
}
```

---

### 2. GET ALL HOMEWORK ANSWERS (GET /homework-answer-student)
**No Request Body Required**

**Expected Response (200):**
```json
[
  {
    "id": 1,
    "student_id": 5,
    "homework_id": 1,
    "title": "My JavaScript Assignment #1 Answer",
    "file": "student_answer_1.pdf",
    "created_at": "2026-02-19T10:30:00.000Z",
    "update_at": "2026-02-19T10:30:00.000Z",
    "students": {...},
    "homework": {...},
    "homeworkResults": []
  }
]
```

---

### 3. GET HOMEWORK ANSWER BY ID (GET /homework-answer-student/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "student_id": 5,
  "homework_id": 1,
  "title": "My JavaScript Assignment #1 Answer",
  "file": "student_answer_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

### 4. UPDATE HOMEWORK ANSWER (PUT /homework-answer-student/{id})
**Path Parameter:** `id = 1`

**Request Body:**
```json
{
  "title": "My JavaScript Assignment #1 Answer - Revised",
  "file": "student_answer_1_revised.pdf"
}
```

**Expected Response (200):**
```json
{
  "id": 1,
  "student_id": 5,
  "homework_id": 1,
  "title": "My JavaScript Assignment #1 Answer - Revised",
  "file": "student_answer_1_revised.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:35:00.000Z"
}
```

---

### 5. DELETE HOMEWORK ANSWER (DELETE /homework-answer-student/{id})
**Path Parameter:** `id = 1`

**Expected Response (200):**
```json
{
  "id": 1,
  "student_id": 5,
  "homework_id": 1,
  "title": "My JavaScript Assignment #1 Answer",
  "file": "student_answer_1.pdf",
  "created_at": "2026-02-19T10:30:00.000Z",
  "update_at": "2026-02-19T10:30:00.000Z"
}
```

---

## SUPERADMIN JWT Token Example

When testing with Swagger, you need a valid JWT token. Here's how to get one:

### Step 1: Login via Auth Endpoint
```
POST /auth/login
Content-Type: application/json

{
  "email": "superadmin@crm.com",
  "password": "SuperAdminPassword123"
}
```

### Step 2: Copy the Token
Response will include:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "superadmin@crm.com",
    "role": "SUPERADMIN"
  }
}
```

### Step 3: Authorize in Swagger
1. Click the **Authorize** button in the top-right corner
2. Enter: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
3. Click **Authorize**
4. Now all requests will include the JWT token

---

## Testing Order Recommendation

For complete testing flow, follow this order:

1. **Create a Group** (if not exists) via `/groups`
2. **Create a Teacher** (if not exists) via `/teachers`
3. **Create a Course** (if not exists) via `/courses`
4. **Create Students** (if not exists) via `/students`
5. **Create Lessons** → POST /lessons
6. **Create Attendance** → POST /attendance
7. **Create Homework** → POST /homework
8. **Create Homework Answers** → POST /homework-answer-student
9. **Update records** → PUT endpoints
10. **Retrieve records** → GET endpoints
11. **Delete records** → DELETE endpoints

---

## Error Handling Examples

### 404 - Not Found
```json
{
  "statusCode": 404,
  "message": "Cannot find lesson with ID 999"
}
```

### 400 - Bad Request (Validation Error)
```json
{
  "statusCode": 400,
  "message": [
    "group_id must be a number",
    "topic must be a string"
  ],
  "error": "Bad Request"
}
```

### 401 - Unauthorized (Missing or Invalid Token)
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 - Forbidden (Non-SUPERADMIN User)
```json
{
  "statusCode": 403,
  "message": "Access denied. SUPERADMIN role required"
}
```
