const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');
const Train = require('./Train');


const Reservation = sequelize.define('Reservation', {
  seatsBooked: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

User.hasMany(Reservation, { foreignKey: 'userId' });
Reservation.belongsTo(User, { foreignKey: 'userId' });

Train.hasMany(Reservation, { foreignKey: 'trainId' });
Reservation.belongsTo(Train, { foreignKey: 'trainId' });

module.exports = Reservation;
