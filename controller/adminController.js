const { Admin } = require("../models");
const { validateAdmin } = require("../validation/adminValidation");

// createAdmin

exports.createAdmin = async (req, res) => {
  try {
    const { error } = validateAdmin(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    const admin = await Admin.create(req.body);
    res.status(201).json({
      success: true,
      message: "Admin muvaffaqiyatli yaratildi",
      data: admin,
    });
  } catch (err) {
    console.error("Server xatosi:", err);
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Bu email allaqachon mavjud",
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

// getAdmin

exports.getAdmin = async (req, res) => {
  try {
    const admin = await Admin.findAll({});
    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// getAdminById

exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id, {
      //   include: [{ model: Customer, as: "customer" }],
    });
    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// updateAdmin

exports.updateAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).json({ message: `Admin not found` });

    const { error } = validateAdmin(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validatsiya xatosi",
        errors: error.details.map((err) => err.message),
      });
    }
    await admin.update(req.body);
    res.status(200).json({ data: admin, message: `Updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

//  deleteAdmin

exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).json({ message: `Admin not found` });

    await admin.destroy();
    res.status(200).json({ data: admin, message: `Admin deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

