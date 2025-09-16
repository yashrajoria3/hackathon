require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import routes
const interviewRoutes = require("./routes/interviews");
const candidateInterviewRoutes = require("./routes/candidateInterviews");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

// Connect to database
connectDB();

// Routes
app.use("/api/interviews", interviewRoutes);
app.use("/api/candidate-interviews", candidateInterviewRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Hackathon AI Backend API",
    version: "1.0.0",
    endpoints: {
      "GET /api/interviews": "Get all interviews",
      "GET /api/interviews/recruiter/:recruiterId":
        "Get interviews by recruiter ID",
      "GET /api/interviews/job/:jobId": "Get interviews by job ID",
      "GET /api/interviews/city/:city": "Get interviews by city",
      "GET /api/interviews/job-title/:jobTitle":
        "Get interviews by job title (partial match)",
      "GET /api/interviews/:id": "Get interview by interview ID",
      "POST /api/interviews": "Create new interview",
      "PUT /api/interviews/:id": "Update interview by interview ID",
      "DELETE /api/interviews/:id": "Delete interview by interview ID",
      "POST /api/interviews/:id/candidates": "Add candidate to interview",
      "DELETE /api/interviews/:id/candidates/:candidateId":
        "Remove candidate from interview",
      "POST /api/candidate-interviews": "Store candidate interview data",
      "GET /api/candidate-interviews": "Get all candidate interviews",
      "GET /api/candidate-interviews/candidate/:candidateId": "Get interviews by candidate ID",
      "GET /api/candidate-interviews/interview/:interviewId": "Get interviews by interview ID",
      "GET /api/candidate-interviews/:id": "Get specific candidate interview by ID",
    },
    schema: {
      interviews: {
        recruiter_id: "String (optional)",
        job_id: "String (optional)",
        job_title: "String (optional)",
        city: "String (optional)",
        interview_context: "String (optional)",
        interview_type: "String (optional) - e.g., intent, skillbased, custom",
        interview_id: "String (unique, optional)",
        candidates: "Array of Numbers (optional)",
      },
      candidateInterviews: {
        candidate_id: "String (required)",
        transcript: "Array of Strings (required)",
        summary: "String (required)",
        interview_id: "String (optional)",
      },
    },
    note: "All validations removed for demo purposes - API accepts any data structure",
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "production" ? {} : err.message,
  });
});

// Handle 404 routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 API Documentation: http://localhost:${PORT}`);
});
