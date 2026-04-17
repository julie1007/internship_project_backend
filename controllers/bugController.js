const Bug = require('../models/Bug');
const { handleError } = require('../utils/errorHandler');

// Get all bugs
exports.getAllBugs = async (req, res) => {
  try {
    const bugs = await Bug.find();
    res.status(200).json({
      success: true,
      count: bugs.length,
      data: bugs,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get single bug by ID
exports.getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found',
      });
    }
    res.status(200).json({
      success: true,
      data: bug,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Create new bug
exports.createBug = async (req, res) => {
  try {
    const { title, description, severity, priority, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and description',
      });
    }

    const bug = new Bug({
      ...req.body,
      reportedBy: req.user.name,
    });
    await bug.save();

    res.status(201).json({
      success: true,
      message: 'Bug created successfully',
      data: bug,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Update bug
exports.updateBug = async (req, res) => {
  try {
    let bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found',
      });
    }

    bug = await Bug.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Bug updated successfully',
      data: bug,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Delete bug
exports.deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found',
      });
    }

    await Bug.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Bug deleted successfully',
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Get bugs by status
exports.getBugsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const bugs = await Bug.find({ status });

    res.status(200).json({
      success: true,
      count: bugs.length,
      data: bugs,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// Add comment to bug
exports.addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Please provide text',
      });
    }

    const bug = await Bug.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: { author: req.user.name, text, createdAt: new Date() },
        },
      },
      { new: true }
    );

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Bug not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Comment added successfully',
      data: bug,
    });
  } catch (error) {
    handleError(res, error);
  }
};
