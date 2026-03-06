const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      image: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "default-product.jpg",
      },
      price: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

  return Product;
};

