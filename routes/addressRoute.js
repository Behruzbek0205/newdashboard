const express = require("express");
const router = express.Router();
const addressController = require("../controller/addressController");

/**
 * @swagger
 * tags:
 *   name: Address
 *   description: Add address
 */

router.post("/addAddress", addressController.addAddress);

/**
 * @swagger
 * /address/addAddress:
 *   post:
 *     tags: [Address]
 *     summary: Yangi user yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                title:
 *                  type: string
 *                full_address:
 *                  type: string
 *                phone_number:
 *                  type: string
 *     responses:
 *       201:
 *         description: User yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getAddress", addressController.getAddress);

/**
 * @swagger
 * /address/getAddress:
 *   get:
 *     tags: [Address]
 *     summary: Barcha addresslarni olish
 *     responses:
 *       201:
 *         description: Addresslarni royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getAddressById/:id", addressController.getAddressById);
/**
 * @swagger
 * /address/getAddressById/{id}:
 *   get:
 *     summary: Addressni ID orqali olish
 *     tags: [Address]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Topilgan address
 *       404:
 *         description: Address topilmadi
 */

router.put("/updateAddress/:id", addressController.updateAddress);
/**
 * @swagger
 * /address/updateAddress/{id}:
 *   put:
 *     summary: Address yangilash
 *     tags: [Address]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *                title:
 *                  type: string
 *                full_address:
 *                  type: string
 *                phone_number:
 *                  type: string
 *     responses:
 *       200:
 *         description: Address yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */

router.delete("/deleteAddress/:id", addressController.deleteAddress);

/**
 * @swagger
 * /address/deleteAddress/{id}:
 *   delete:
 *     summary: Addressni o'chirish
 *     tags: [Address]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Address o'chirildi
 *       404:
 *         description: Address topilmadi
 */

module.exports = router;

