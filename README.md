# Hackathon AI Backend

A Node.js backend API for managing interview data with MongoDB Atlas integration.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd hackthon-ai-BE
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   - Update the `.env` file with your MongoDB password:

   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://yash:YOUR_ACTUAL_DB_PASSWORD@cluster0.bsrfd.mongodb.net/hackathon?retryWrites=true&w=majority&appName=Cluster0
   ```

   - Replace `YOUR_ACTUAL_DB_PASSWORD` with your actual MongoDB Atlas password

4. **Start the server**

   ```bash
   # Development mode (with auto-restart)
   npm run dev

   # Production mode
   npm start
   ```

5. **Verify the setup**
   - Open `http://localhost:3000` in your browser
   - You should see the API documentation

## 📊 Database Schema

### Interview Collection

```javascript
{
  "interview_id": "String (unique)",
  "type": "String",
  "title": "String",
  "description": "String",
  "max_questions_to_be_asked": "Number",
  "instructions": "String",
  "topics": ["Array of Strings"],
  "createdAt": "Date (auto-generated)",
  "updatedAt": "Date (auto-generated)"
}
```

## 🛠 API Endpoints

### Base URL

```
http://localhost:3000/api
```

### Interviews Endpoints

#### 1. Get All Interviews

- **GET** `/api/interviews`
- **Description**: Retrieve all interviews from the database
- **Response**:
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "interview_id": "INT-001",
        "type": "intent",
        "title": "Job Interest Assessment",
        "description": "Quick assessment to determine candidate's genuine interest in the position",
        "max_questions_to_be_asked": 3,
        "instructions": "Focus on understanding the candidate's motivation...",
        "topics": ["Are you available to start immediately?", "..."],
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
      }
    ]
  }
  ```

#### 2. Get Interview by ID

- **GET** `/api/interviews/:id`
- **Description**: Retrieve a specific interview by interview_id
- **Parameters**: `id` - The interview_id (e.g., INT-001)
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "interview_id": "INT-001",
      "type": "intent",
      "title": "Job Interest Assessment"
      // ... other fields
    }
  }
  ```

#### 3. Create New Interview

- **POST** `/api/interviews`
- **Description**: Create a new interview
- **Request Body**:
  ```json
  {
    "interview_id": "INT-002",
    "type": "technical",
    "title": "Technical Skills Assessment",
    "description": "Assess candidate's technical capabilities",
    "max_questions_to_be_asked": 5,
    "instructions": "Focus on practical coding problems and system design",
    "topics": [
      "Data structures and algorithms",
      "System design principles",
      "Code optimization"
    ]
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Interview created successfully",
    "data": {
      // ... created interview object
    }
  }
  ```

#### 4. Update Interview

- **PUT** `/api/interviews/:id`
- **Description**: Update an existing interview
- **Parameters**: `id` - The interview_id
- **Request Body**: Any fields to update
- **Response**:
  ```json
  {
    "success": true,
    "message": "Interview updated successfully",
    "data": {
      // ... updated interview object
    }
  }
  ```

#### 5. Delete Interview

- **DELETE** `/api/interviews/:id`
- **Description**: Delete an interview by ID
- **Parameters**: `id` - The interview_id
- **Response**:
  ```json
  {
    "success": true,
    "message": "Interview deleted successfully"
  }
  ```

## 🧪 Testing the API

### Using cURL

1. **Create a new interview**:

   ```bash
   curl -X POST http://localhost:3000/api/interviews \
     -H "Content-Type: application/json" \
     -d @sample-data.json
   ```

2. **Get all interviews**:

   ```bash
   curl http://localhost:3000/api/interviews
   ```

3. **Get specific interview**:
   ```bash
   curl http://localhost:3000/api/interviews/INT-001
   ```

### Using Postman

1. Import the following collection or create requests manually:
   - GET: `http://localhost:3000/api/interviews`
   - POST: `http://localhost:3000/api/interviews` (with JSON body)
   - GET: `http://localhost:3000/api/interviews/INT-001`
   - PUT: `http://localhost:3000/api/interviews/INT-001`
   - DELETE: `http://localhost:3000/api/interviews/INT-001`

## 🔧 Project Structure

```
hackthon-ai-BE/
├── models/
│   └── Interview.js          # Mongoose schema for interviews
├── routes/
│   └── interviews.js         # API routes for interviews
├── .env                      # Environment variables
├── index.js                  # Main server file
├── package.json              # Dependencies and scripts
├── sample-data.json          # Sample interview data
└── README.md                 # This file
```

## 🔍 Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Validation errors, duplicate interview_id
- **404 Not Found**: Interview not found, invalid routes
- **500 Internal Server Error**: Database connection issues, server errors

Example error response:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": ["interview_id is required", "title is required"]
}
```

## 🚀 Deployment

### Environment Variables for Production

```
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://yash:YOUR_PASSWORD@cluster0.bsrfd.mongodb.net/hackathon?retryWrites=true&w=majority&appName=Cluster0
```

### Deploy to Heroku (example)

1. Create Heroku app: `heroku create your-app-name`
2. Set environment variables: `heroku config:set MONGODB_URI=your_connection_string`
3. Deploy: `git push heroku main`

## 📝 Notes

- Make sure to replace `YOUR_DB_PASSWORD` in `.env` with your actual MongoDB Atlas password
- The database name is set to `hackathon` as requested
- The collection will be named `interviews` (Mongoose will pluralize the model name)
- All timestamps are automatically managed by Mongoose
- CORS is enabled for all origins (adjust for production use)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Create a Pull Request

## 📄 License

This project is licensed under the ISC License.
