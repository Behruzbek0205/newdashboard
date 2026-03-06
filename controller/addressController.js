const { Address } = require("../models");
const { validateAddress } = require("../validation/addressValidation");

// addAddress

exports.addAddress = async (req, res) => {
  try {
    const { error } = validateAddress(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    const address = await Address.create(req.body);
    res.status(201).json({
      success: true,
      message: "Address muvaffaqiyatli qoshildi",
      data: address,
    });
  } catch (err) {
    console.error("Server xatosi:", err);
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Bu address allaqachon mavjud",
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

// getAddress

exports.getAddress = async (req, res) => {
  try {
    const address = await Address.findAll({});
    res.status(200).json(address);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// getAddressById

exports.getAddressById = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    res.status(200).json(address);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// updateAddress

exports.updateAddress = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    if (!address) return res.status(404).json({ message: `Address not found` });

    const { error } = validateAddress(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validatsiya xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    await address.update(req.body);
    res.status(200).json({ data: address, message: `Updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

//  deleteAddress

exports.deleteAddress = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    if (!address) return res.status(404).json({ message: `Address not found` });

    await address.destroy();
    res.status(200).json({ data: address, message: `Address deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

