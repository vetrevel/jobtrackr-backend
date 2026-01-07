const express = require("express");
const router = express.Router();
const Job = require("../models/Job"); // ✅ THIS WAS MISSING

// GET all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE job (with validation)
router.post("/", async (req, res) => {
  try {
    const { title, company, status, date } = req.body;

    // API-level validation
    if (
      !title?.trim() ||
      !company?.trim() ||
      !status?.trim() ||
      !date?.trim()
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const job = new Job({
      title: title.trim(),
      company: company.trim(),
      status,
      date,
    });

    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE job
router.put("/:id", async (req, res) => {
  try {
    const { title, company, status, date } = req.body;

    if (
      !title?.trim() ||
      !company?.trim() ||
      !status?.trim() ||
      !date?.trim()
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      {
        title: title.trim(),
        company: company.trim(),
        status,
        date,
      },
      { new: true, runValidators: true }
    );

    res.json(updatedJob);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE job
router.delete("/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
