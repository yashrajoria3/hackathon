const mongoose = require("mongoose");

const candidateInterviewSchema = new mongoose.Schema(
  {
    candidate_id: {
      type: String,
      required: true,
    },
    transcript: {
      type: [Object],
      required: true,
      default: [],
    },
    summary: {
      type: String,
      required: true,
    },
    interview_id: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const CandidateInterview = mongoose.model("CandidateInterview", candidateInterviewSchema);

module.exports = CandidateInterview;
