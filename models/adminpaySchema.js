const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  const adminPay = sequelize.define("adminPay", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    card_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    month: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cvv: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  return adminPay;
};

