const express = require('express');
const router = express.Router();
const {
  getAllTrains,
  createTrain,
  updateTrain,
  deleteTrain,
} = require('../controllers/trainController');

const { protect, isAdmin } = require('../middlewares/auth');

// Accessible à tous
router.get('/', getAllTrains);

// Admin uniquement
router.post('/', protect, isAdmin, createTrain);
router.put('/:id', protect, isAdmin, updateTrain);
router.delete('/:id', protect, isAdmin, deleteTrain);

module.exports = router;
