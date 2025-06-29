const express = require('express');
const router = express.Router();
const {
  createReservation,
  getMyReservations,
  getAllReservations,
} = require('../controllers/reservationController');

const { protect, isAdmin } = require('../middlewares/auth');

router.post('/', protect, createReservation);
router.get('/me', protect, getMyReservations);
router.get('/', protect, isAdmin, getAllReservations); // admin only

module.exports = router;
