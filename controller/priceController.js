const { Product } = require("../models");
const { validateProduct } = require("../validation/priceValidation");

// createProduct

exports.createProduct = async (req, res) => {
  try {
    const { error } = validateProduct(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product muvaffaqiyatli qoshildi",
      data: product,
    });
  } catch (err) {
    console.error("Server xatosi:", err);
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Bu product allaqachon mavjud",
      });
    }
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Malumotlar validatsiyadan otmadi",
        errors: err.errors.map((e) => e.message),
      });
    }
    res.status(500).json({
      success: false,
      message: "Server xatosi",
      error: err.message,
    });
  }
};

// getProduct

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findAll({});
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// getProductById

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {});
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// updateProduct

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: `product topilmadi` });

    const { error } = validateProduct(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validatsiya xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    await product.update(req.body);
    res.status(200).json({ data: product, message: `Updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

//  deleteProduct

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: `Product topilmadi` });

    await product.destroy();
    res.status(200).json({ data: product, message: `Product deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

