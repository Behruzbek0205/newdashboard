const { AdminPay } = require("../models");
const { validationAdminPay } = require("../validation/adminpayValidation");

// create Card

exports.createCard = async (req, res) => {
  try {
    const { error } = validationAdminPay(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    const adminpay = await AdminPay.create(req.body);
    res.status(201).json({
      success: true,
      message: "Card muvaffaqiyatli royxatdan otdi",
      data: adminpay,
    });
  } catch (err) {
    console.error("Server xatosi:", err);
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Bu card allaqachon mavjud",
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

// getCard

exports.getCard = async (req, res) => {
  try {
    const adminpay = await AdminPay.findAll({});
    if (!adminpay) return res.status(404).json({ message: "Card topilmadi" });
    res.status(200).json(adminpay);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// getCardById

exports.getCardById = async (req, res) => {
  try {
    const adminpay = await AdminPay.findByPk(req.params.id, {});
    if (!adminpay) return res.status(404).json({ message: "Card topilmadi" });
    res.status(200).json(adminpay);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// updateCard

exports.updateCard = async (req, res) => {
  try {
    const adminpay = await AdminPay.findByPk(req.params.id);
    if (!adminpay) return res.status(404).json({ message: `Card topilmadi` });

    const { error } = validationAdminPay(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validatsiya xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    await adminpay.update(req.body);
    res.status(200).json({ data: adminpay, message: `Updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

//  deleteCard

exports.deleteCard = async (req, res) => {
  try {
    const adminpay = await AdminPay.findByPk(req.params.id);
    if (!adminpay) return res.status(404).json({ message: `Card topilmadi` });

    await adminpay.destroy();
    res.status(200).json({ data: adminpay, message: `Card successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

