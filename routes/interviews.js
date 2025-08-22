const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");

// GET all interviews
router.get("/", async (req, res) => {
  try {
    const interviews = await Interview.find();
    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET interviews by recruiter ID
router.get("/recruiter/:recruiterId", async (req, res) => {
  try {
    const interviews = await Interview.find({
      recruiter_id: req.params.recruiterId,
    });

    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET interviews by job ID
router.get("/job/:jobId", async (req, res) => {
  try {
    const interviews = await Interview.find({ job_id: req.params.jobId });

    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET interviews by city
router.get("/city/:city", async (req, res) => {
  try {
    const interviews = await Interview.find({ city: req.params.city });

    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET interviews by job title
router.get("/job-title/:jobTitle", async (req, res) => {
  try {
    // Use regex for partial matching of job titles
    const interviews = await Interview.find({
      job_title: { $regex: req.params.jobTitle, $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: interviews.length,
      data: interviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// GET interview by interview ID
router.get("/:id", async (req, res) => {
  try {
    const interview = await Interview.findOne({ interview_id: req.params.id });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    res.status(200).json({
      success: true,
      data: interview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// POST create new interview
router.post("/", async (req, res) => {
  try {
    const interview = new Interview(req.body);
    const savedInterview = await interview.save();

    res.status(201).json({
      success: true,
      message: "Interview created successfully",
      data: savedInterview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// PUT update interview by interview ID
router.put("/:id", async (req, res) => {
  try {
    const updatedInterview = await Interview.findOneAndUpdate(
      { interview_id: req.params.id },
      req.body,
      { new: true }
    );

    if (!updatedInterview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Interview updated successfully",
      data: updatedInterview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// DELETE interview by interview ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedInterview = await Interview.findOneAndDelete({
      interview_id: req.params.id,
    });

    if (!deletedInterview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Interview deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// POST add candidate to interview
router.post("/:id/candidates", async (req, res) => {
  try {
    const { candidate_id } = req.body;
    const interview = await Interview.findOne({ interview_id: req.params.id });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    if (!interview.candidates) {
      interview.candidates = [];
    }

    interview.candidates.push(candidate_id);
    await interview.save();

    res.status(200).json({
      success: true,
      message: "Candidate added successfully",
      data: interview,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

// DELETE remove candidate from interview
router.delete("/:id/candidates/:candidateId", async (req, res) => {
  try {
    const candidateId = parseInt(req.params.candidateId);
    const interview = await Interview.findOne({ interview_id: req.params.id });

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    if (interview.candidates && interview.candidates.length > 0) {
      const candidateIndex = interview.candidates.indexOf(candidateId);
      if (candidateIndex !== -1) {
        interview.candidates.splice(candidateIndex, 1);
        await interview.save();
      }
    }

    res.status(200).json({
      success: true,
      message: "Candidate removed successfully",
      data: interview,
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
