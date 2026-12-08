const express = require('express');
const mongoose = require('mongoose');
const Issue = require('../models/Issue');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const ALLOWED_STATUSES = ['Open', 'In Progress', 'Resolved'];
const ALLOWED_PRIORITIES = ['Low', 'Medium', 'High'];

router.use(protect);

// @route   GET /api/issues
// @desc    Get logged-in user's issues with optional search (by title), status, and priority filters
router.get('/', async (req, res) => {
  try {
    const { search, status, priority } = req.query;
    const filter = { user: req.user._id };

    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }

    if (status && status !== 'All') {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status filter' });
      }
      filter.status = status;
    }

    if (priority && priority !== 'All') {
      if (!ALLOWED_PRIORITIES.includes(priority)) {
        return res.status(400).json({ message: 'Invalid priority filter' });
      }
      filter.priority = priority;
    }

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(issues);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch issues' });
  }
});

// @route   POST /api/issues
// @desc    Create a new issue owned by the logged-in user
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Issue title is required' });
    }

    const issuePayload = {
      user: req.user._id,
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
    };

    if (priority !== undefined) {
      if (!ALLOWED_PRIORITIES.includes(priority)) {
        return res.status(400).json({ message: 'Priority must be Low, Medium, or High' });
      }
      issuePayload.priority = priority;
    }

    if (status !== undefined) {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Status must be Open, In Progress, or Resolved' });
      }
      issuePayload.status = status;
    }

    const createdIssue = await Issue.create(issuePayload);
    return res.status(201).json(createdIssue);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create issue' });
  }
});

// @route   PUT /api/issues/:id
// @desc    Update an issue owned by the logged-in user
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid issue ID' });
    }

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    if (issue.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: you do not own this issue' });
    }

    const updates = {};

    if (req.body.title !== undefined) {
      if (!String(req.body.title).trim()) {
        return res.status(400).json({ message: 'Issue title cannot be empty' });
      }
      updates.title = String(req.body.title).trim();
    }

    if (req.body.description !== undefined) {
      updates.description = String(req.body.description).trim();
    }

    if (req.body.priority !== undefined) {
      if (!ALLOWED_PRIORITIES.includes(req.body.priority)) {
        return res.status(400).json({ message: 'Priority must be Low, Medium, or High' });
      }
      updates.priority = req.body.priority;
    }

    if (req.body.status !== undefined) {
      if (!ALLOWED_STATUSES.includes(req.body.status)) {
        return res.status(400).json({ message: 'Status must be Open, In Progress, or Resolved' });
      }
      updates.status = req.body.status;
    }

    const updatedIssue = await Issue.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    return res.status(200).json(updatedIssue);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update issue' });
  }
});

// @route   DELETE /api/issues/:id
// @desc    Delete an issue owned by the logged-in user
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid issue ID' });
    }

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    if (issue.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: you do not own this issue' });
    }

    await issue.deleteOne();
    return res.status(200).json({ message: 'Issue deleted successfully', id: req.params.id });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete issue' });
  }
});

module.exports = router;