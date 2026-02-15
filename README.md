# Role-Based Appointment Booking System - Backend

A NestJS backend API for a role-based appointment booking system with JWT authentication and MongoDB database.

## Features

- ✅ **Role-Based Access Control (RBAC)**: Three user roles - Admin, Doctor, and Patient
- ✅ **Appointment Booking**: Patients can book slots; validation for double-booking
- ✅ **Doctor Search**: Find doctors by name or specialization
- ✅ **Doctor Approval Workflow**: Doctors require admin approval before login
- ✅ **Admin Management**: APIs to manage doctor approvals and view all users
- ✅ **Doctor Profile**: APIs for doctors to view and update their profile
- ✅ **JWT Authentication**: Secure token-based authentication
- ✅ **User Registration**: Separate registration endpoints for Doctors and Patients
- ✅ **Comprehensive Validation**: Request validation using class-validator
- ✅ **MongoDB Integration**: Using Mongoose ODM
- ✅ **Admin Account**: Pre-seeded admin account on startup
- ✅ **Error Handling**: Comprehensive error responses
- ✅ **CORS Enabled**: Ready for frontend integration

## Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (Passport + JWT Strategy)
- **Validation**: class-validator & class-transformer
- **Password Hashing**: bcrypt

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

```bash
cd backend
npm install
```

## Configuration

The `.env` file contains the following configuration:

```env
MONGODB_URI=mongodb://localhost:27017/booking-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d
PORT=3000
```

> ⚠️ **Important**: Make sure MongoDB is running before starting the application.

### Starting MongoDB Locally

**Windows (if using MongoDB installed locally):**
```bash
mongod
```

**Or use MongoDB Atlas** (cloud): Update `MONGODB_URI` in `.env` with your Atlas connection string.

## Running the Application

```bash
# Development mode with hot-reload
npm run start:dev

# Production mode
npm run start:prod
```

The server will start on `http://localhost:3000`

## Admin Account

On first startup, an admin account is automatically seeded with these credentials:

```
Email: admin@gmail.com
Password: admin@123
```

## API Endpoints

### Authentication Endpoints

#### 1. Patient Registration

**Endpoint**: `POST /auth/register/patient`

**Request Body**:
```json
{
  "email": "patient@example.com",
  "password": "Patient@123",
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "phone": "+1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "bloodGroup": "O+",
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+1234567891",
    "relation": "Spouse"
  },
  "medicalHistory": {
    "allergies": ["Peanuts"],
    "chronicConditions": ["Asthma"],
    "currentMedications": ["Inhaler"]
  }
}
```

**Validation Rules**:
- Email must be valid
- Password: min 8 chars, must contain uppercase, lowercase, number, and special character
- Phone: international format
- All required fields must be provided

---

#### 2. Doctor Registration

**Endpoint**: `POST /auth/register/doctor`

**Request Body**:
```json
{
  "email": "doctor@example.com",
  "password": "Doctor@123",
  "firstName": "Jane",
  "lastName": "Smith",
  "specialization": "Cardiology",
  "licenseNumber": "DOC123456789",
  "phone": "+1234567890",
  "qualifications": ["MBBS", "MD Cardiology"],
  "experience": 10,
  "consultationFee": 500,
  "availableDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "availableTimeSlots": {
    "start": "09:00",
    "end": "17:00"
  },
  "department": "Cardiology"
}
```

**Validation Rules**:
- Email must be valid and unique
- License number must be unique
- At least one qualification required
- Experience and consultation fee must be positive numbers
- Time slots in HH:mm format

---

#### 3. Login (All Roles)

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "admin@gmail.com",
  "password": "admin@123"
}
```

**Response**:
```json
{
  "message": "Login successful",
  "user": {
    "_id": "...",
    "email": "admin@gmail.com",
    "role": "admin",
    "firstName": "System",
    "lastName": "Administrator",
    ...
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

#### 4. Admin Endpoints (Protected: Admin Only)

**Get Pending Doctors**:
`GET /admin/doctors/pending`

**Approve Doctor**:
`PUT /admin/doctors/:id/approve`

**Reject Doctor**:
`PUT /admin/doctors/:id/reject`

**Get All Doctors**:
`GET /admin/doctors?status=approved` (optional status filter)

**Get All Patients**:
`GET /admin/patients`

---

#### 5. Doctor Endpoints (Protected: Doctor Only)

**Get Profile**:
`GET /doctor/profile`

**Update Profile**:
`PUT /doctor/profile`

**Request Body**:
```json
{
  "consultationFee": 600,
  "experience": 12,
  "department": "Neurology",
  "availableDays": ["Monday", "Wednesday", "Friday"]
}
```

---

#### 6. Appointment Endpoints

**Book Appointment (Patient)**:
`POST /appointments/book`
Body:
```json
{
  "doctorId": "doctor_id_here",
  "date": "2026-02-25",
  "slot": "10:30",
  "symptoms": "Fever and cold",
  "notes": "First visit"
}
```

**Get My Appointments (Patient)**:
`GET /appointments/patient/my-appointments`

**Get My Schedule (Doctor)**:
`GET /appointments/doctor/my-schedule?date=2026-02-25` (date optional)

**Cancel Appointment**:
`PUT /appointments/:id/cancel`

**Complete Appointment (Doctor)**:
`PUT /appointments/:id/complete`

---

#### 7. Public Endpoints

**Search Doctors**:
`GET /doctor/search?query=cardio` (Search by name, specialization, department)

## Testing the API

### Using cURL

**Patient Registration**:
```bash
curl -X POST http://localhost:3000/auth/register/patient \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@test.com",
    "password": "Patient@123",
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-01",
    "gender": "male",
    "phone": "+1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    }
  }'
```

**Doctor Registration**:
```bash
curl -X POST http://localhost:3000/auth/register/doctor \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@test.com",
    "password": "Doctor@123",
    "firstName": "Jane",
    "lastName": "Smith",
    "specialization": "Cardiology",
    "licenseNumber": "DOC123456",
    "phone": "+1234567891",
    "qualifications": ["MBBS", "MD"],
    "experience": 10,
    "consultationFee": 500
  }'
```

**Admin Login**:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@gmail.com", "password": "admin@123"}'
```

### Using Postman

1. Import the endpoints as specified above
2. Set the base URL to `http://localhost:3000`
3. Use JSON body format for all requests
4. Save the `access_token` from login response for future authenticated requests

## Database Schema

### User (Base Schema)
- email (unique, required)
- password (hashed, required)
- role (admin/doctor/patient)
- isActive (boolean)
- timestamps

### Patient (extends User)
- firstName, lastName
- dateOfBirth
- gender
- phone
- address (street, city, state, zipCode)
- bloodGroup (optional)
- emergencyContact (optional)
- medicalHistory (allergies, chronicConditions, currentMedications)

### Doctor (extends User)
- firstName, lastName
- specialization
- licenseNumber (unique)
- phone
- qualifications (array)
- experience (years)
- consultationFee
- availableDays (array)
- availableTimeSlots (start, end times)
- department (optional)

### Admin (extends User)
- firstName, lastName
- phone (optional)

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt with salt rounds
2. **JWT Tokens**: Secure token-based authentication with configurable expiration
3. **Validation**: Comprehensive input validation on all endpoints
4. **CORS**: Configured for cross-origin requests
5. **Role-based Guards**: Ready for implementing role-specific endpoint protection

## Error Responses

The API returns standard HTTP status codes and error messages:

- **400 Bad Request**: Validation errors
- **401 Unauthorized**: Invalid credentials or missing token
- **409 Conflict**: Duplicate email or license number
- **500 Internal Server Error**: Server errors

Example error response:
```json
{
  "statusCode": 409,
  "message": "Email already registered",
  "error": "Conflict"
}
```

## Next Steps

This backend currently implements authentication and authorization. Future enhancements can include:

- Appointment booking endpoints
- Doctor availability management
- Patient medical records
- Admin dashboard endpoints
- Email notifications
- File uploads for medical documents
- Payment integration

## Project Structure

```
backend/
├── src/
│   ├── auth/
│   │   ├── decorators/
│   │   │   └── roles.decorator.ts
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   ├── register-doctor.dto.ts
│   │   │   └── register-patient.dto.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── strategies/
│   │   │   └── jwt.strategy.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   ├── schemas/
│   │   ├── admin.schema.ts
│   │   ├── doctor.schema.ts
│   │   ├── patient.schema.ts
│   │   └── user.schema.ts
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── .env
├── package.json
└── tsconfig.json
```

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
