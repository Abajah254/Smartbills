# Smart Bills System

A HIPAA-compliant practice management system designed for medical specialists to track patient encounters and generate receipts after consultations.

## Features

- Patient tracking and management
- Visit/consultation tracking
- HIPAA-compliant data handling
- RESTful API backend
- Modern React frontend with TypeScript
- MongoDB database integration
- Secure authentication (planned)
- Responsive design for web and mobile access

## Project Structure

```
smart-bills-system/
├├frontend/                 # React frontend application
│  ├─public/
│  └─src/
│     ├─components/         # Reusable UI components
│     ├─pages/              # Page components
│     ├─services/           # API service calls
│     ├─utils/              # Utility functions
│     ├─hooks/              # Custom React hooks
│     ├─contexts/           # React context providers
│     ├─assets/             # Static assets (images, icons)
│     └─styles/             # CSS/styles
├─backend/                  # Node.js/Express backend
│  ├─src/
│  │  ├─controllers/        # Request handlers
│  │  ├─models/             # Database models
│  │  ├─routes/             # API route definitions
│  │  ├─middleware/         # Custom middleware
│  │  ├─config/             # Configuration files
│  │  ├─services/           # Business logic services
│  │  └─utils/              # Utility functions
│  ├─.env                   # Environment variables
│  ├─package.json           # Backend dependencies
│  └─tsconfig.json          # TypeScript configuration
└─README.md                 # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- npm (v8+)
- MongoDB (v5+)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on the example:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/smartbills
   JWT_SECRET=your_jwt_secret_here_change_in_production
   NODE_ENV=development
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:5000`

## API Endpoints

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update a patient
- `DELETE /api/patients/:id` - Delete a patient

### Visits
- `GET /api/visits` - Get all visits
- `GET /api/visits/:id` - Get visit by ID
- `GET /api/visits/patient/:patientId` - Get visits by patient ID
- `POST /api/visits` - Create a new visit
- `PUT /api/visits/:id` - Update a visit
- `DELETE /api/visits/:id` - Delete a visit

## HIPAA Compliance Considerations

This system implements the following security measures to support HIPAA compliance:

1. **Data Encryption**
   - Environment variables for sensitive configuration
   - Planned implementation of field-level encryption for PHI
   - HTTPS/TLS for data in transit

2. **Access Controls**
   - Role-based access control (planned)
   - Authentication middleware (planned)
   - Audit logging (planned)

3. **Data Integrity**
   - Input validation and sanitization
   - Error handling without exposing sensitive information

4. **Security Best Practices**
   - Helmet.js for HTTP header security
   - CORS configuration
   - Request logging with Morgan

## Future Enhancements

1. **Authentication & Authorization**
   - JWT-based authentication
   - Role-based access control (Admin, Doctor, Staff)
   - Password hashing and secure storage

2. **Enhanced Features**
   - Appointment scheduling
   - Receipt generation and printing
   - Payment processing integration
   - Reporting and analytics dashboard
   - HIPAA-compliant messaging

3. **Infrastructure Improvements**
   - Docker containerization
   - CI/CD pipeline
   - Automated testing suite
   - Performance monitoring
   - Backup and disaster recovery

## License

MIT

## Disclaimer

This is a foundation for a HIPAA-compliant system. Actual HIPAA compliance requires:
- Proper configuration and deployment
- Business Associate Agreements (BAAs) with service providers
- Regular security assessments and audits
- Comprehensive policies and procedures
- Workforce training programs

Consult with healthcare compliance professionals and legal experts for production deployment in healthcare settings.