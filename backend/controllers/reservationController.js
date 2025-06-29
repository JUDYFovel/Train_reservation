const Reservation = require('../models/Reservation');
const Train = require('../models/Train');

exports.createReservation = async (req, res) => {
  const userId = req.user.id;
  const { trainId, seatsBooked } = req.body;

  try {
    const train = await Train.findByPk(trainId);
    if (!train) return res.status(404).json({ message: "Train introuvable" });

    if (train.seats < seatsBooked) {
      return res.status(400).json({ message: "Pas assez de places disponibles" });
    }

    const reservation = await Reservation.create({ userId, trainId, seatsBooked });

    // Mise à jour des places disponibles
    train.seats -= seatsBooked;
    await train.save();

    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la réservation" });
  }
};

exports.getMyReservations = async (req, res) => {
  const userId = req.user.id;

  try {
    const reservations = await Reservation.findAll({
      where: { userId },
      include: ['Train']
    });

    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération" });
  }
};

exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.findAll({
      include: ['User', 'Train'],
    });

    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
