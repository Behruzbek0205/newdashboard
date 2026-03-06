const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const User = require("./userSchema")(sequelize, Sequelize.DataTypes);
const AdminPay = require("./adminpaySchema")(sequelize, Sequelize.DataTypes);
const Admin = require("./adminSchema")(sequelize, Sequelize.DataTypes);
const Address = require("./addressSchema")(sequelize, Sequelize.DataTypes);
const Card = require("./addcardSchema")(sequelize, Sequelize.DataTypes);
const Product = require("./priceSchema")(sequelize, Sequelize.DataTypes);
// const Liked = require("./likedcardSchema")(sequelize, Sequelize.DataTypes);

// User.associate(sequelize.models);

module.exports = {
  sequelize,
  Sequelize,
  User,
  AdminPay,
  Admin,
  Card,
  Address,
  Product,
  // Liked,
};

