const Train = require('../models/Train');

// GET /api/trains → liste tous les trains
exports.getAllTrains = async (req, res) => {
  try {
    const trains = await Train.findAll({ order: [['departureTime', 'ASC']] });
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// POST /api/trains → ajouter un train (admin)
exports.createTrain = async (req, res) => {
  const { name, departure, arrival, departureTime, seats } = req.body;

  try {
    const train = await Train.create({
      name,
      departure,
      arrival,
      departureTime,
      seats,
    });

    res.status(201).json(train);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la création' });
  }
};

// PUT /api/trains/:id → modifier un train (admin)
exports.updateTrain = async (req, res) => {
  const { id } = req.params;
  const { name, departure, arrival, departureTime, seats } = req.body;

  try {
    const train = await Train.findByPk(id);
    if (!train) return res.status(404).json({ message: 'Train non trouvé' });

    train.set({ name, departure, arrival, departureTime, seats });
    await train.save();

    res.json(train);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour' });
  }
};

// DELETE /api/trains/:id → supprimer un train (admin)
exports.deleteTrain = async (req, res) => {
  const { id } = req.params;

  try {
    const train = await Train.findByPk(id);
    if (!train) return res.status(404).json({ message: 'Train non trouvé' });

    await train.destroy();
    res.json({ message: 'Train supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la suppression' });
  }
};
