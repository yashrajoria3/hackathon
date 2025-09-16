const express = require("express");
const router = express.Router();
const CandidateInterview = require("../models/CandidateInterview");

// POST create new candidate interview data
router.post("/", async (req, res) => {
  try {
    const { candidate_id, transcript, summary, interview_id } = req.body;

    // Validate required fields
    if (!candidate_id) {
      return res.status(400).json({
        success: false,
        message: "candidate_id is required",
      });
    }

    if (!transcript || !Array.isArray(transcript)) {
      return res.status(400).json({
        success: false,
        message: "transcript is required and must be an array",
      });
    }

    if (!summary || typeof summary !== 'string') {
      return res.status(400).json({
        success: false,
        message: "summary is required and must be a string",
      });
    }

    // Create new candidate interview record
    const candidateInterviewData = {
      candidate_id,
      transcript,
      summary,
    };

    // Add interview_id if provided
    if (interview_id) {
      candidateInterviewData.interview_id = interview_id;
    }

    const candidateInterview = new CandidateInterview(candidateInterviewData);
    const savedCandidateInterview = await candidateInterview.save();

    res.status(201).json({
      success: true,
      message: "Candidate interview data stored successfully",
      data: savedCandidateInterview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET all candidate interviews
router.get("/", async (req, res) => {
  try {
    const candidateInterviews = await CandidateInterview.find();
    res.status(200).json({
      success: true,
      count: candidateInterviews.length,
      data: candidateInterviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET candidate interviews by candidate ID
router.get("/candidate/:candidateId", async (req, res) => {
  try {
    const candidateInterviews = await CandidateInterview.find({
      candidate_id: req.params.candidateId,
    });

    res.status(200).json({
      success: true,
      count: candidateInterviews.length,
      data: candidateInterviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET candidate interviews by interview ID
router.get("/interview/:interviewId", async (req, res) => {
  try {
    const candidateInterviews = await CandidateInterview.find({
      interview_id: req.params.interviewId,
    });

    res.status(200).json({
      success: true,
      count: candidateInterviews.length,
      data: candidateInterviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET specific candidate interview by ID
router.get("/:id", async (req, res) => {
  try {
    const candidateInterview = await CandidateInterview.findById(req.params.id);

    if (!candidateInterview) {
      return res.status(404).json({
        success: false,
        message: "Candidate interview not found",
      });
    }

    res.status(200).json({
      success: true,
      data: candidateInterview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

module.exports = router;
