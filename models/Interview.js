const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    recruiter_id: {
      type: String,
    },
    job_id: {
      type: String,
    },
    job_title: {
      type: String,
    },
    city: {
      type: String,
    },
    interview_context: {
      type: String,
    },
    interview_type: {
      type: String,
    },
    interview_id: {
      type: String,
      unique: true,
    },
    candidates: [
      {
        type: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Interview = mongoose.model("Interview", interviewSchema);

module.exports = Interview;
