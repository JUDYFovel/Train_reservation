const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
require('dotenv').config();
require('./models/User');
require('./models/Train');
require('./models/Reservation');
const authRoutes = require('./routes/authRoutes');
const trainRoutes = require('./routes/trainRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes ici
app.use('/api/auth', authRoutes);
app.use('/api/trains', trainRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/users', userRoutes);


const PORT = process.env.PORT || 5000;

sequelize.sync({ force: false }) // force: true pour reset les tables
  .then(() => {
    console.log('✅ MySQL connecté.');
    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('❌ Erreur connexion DB :', err));
