const express = require('express');
const router = express.Router();
const bugController = require('../controllers/bugController');
const { protect } = require('../utils/authMiddleware');

// Get all bugs
router.get('/', protect, bugController.getAllBugs);

// Get single bug by ID
router.get('/:id', protect, bugController.getBugById);

// Get bugs by status
router.get('/status/:status', protect, bugController.getBugsByStatus);

// Create new bug
router.post('/', protect, bugController.createBug);

// Update bug
router.put('/:id', protect, bugController.updateBug);

// Delete bug
router.delete('/:id', protect, bugController.deleteBug);

// Add comment to bug
router.post('/:id/comments', protect, bugController.addComment);

module.exports = router;
