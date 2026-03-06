const { Card } = require("../models");
const { validateCard } = require("../validation/addcardValidation");

// createCard

exports.createCard = async (req, res) => {
  try {
    const { error } = validateCard(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    const card = await Card.create(req.body);
    res.status(201).json({
      success: true,
      message: "Maxsulot muvaffaqiyatli qoshildi",
      data: card,
    });
  } catch (err) {
    console.error("Server xatosi:", err);
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Bu maxsulot allaqachon mavjud",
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
    const card = await Card.findAll({});
    res.status(200).json(card);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// getCardById

exports.getCardById = async (req, res) => {
  try {
    const card = await Card.findByPk(req.params.id);
    res.status(200).json(card);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// updateCard

exports.updateCard = async (req, res) => {
  try {
    const card = await Card.findByPk(req.params.id);
    if (!card) return res.status(404).json({ message: `Card not found` });

    const { error } = validateCard(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validatsiya xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    await card.update(req.body);
    res.status(200).json({ data: card, message: `Updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

//  deleteCard

exports.deleteCard = async (req, res) => {
  try {
    const card = await Card.findByPk(req.params.id);
    if (!card) return res.status(404).json({ message: `Card not found` });

    await card.destroy();
    res.status(200).json({ data: card, message: `Card deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

