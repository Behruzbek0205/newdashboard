const express = require("express");
const router = express.Router();
const adminpayController = require("../controller/adminpayController");

/**
 * @swagger
 * tags:
 *   name: AdminPay
 *   description: admin tolov qismi
 */

router.post("/createCard", adminpayController.createCard);

/**
 * @swagger
 * /adminpay/createCard:
 *   post:
 *     tags: [AdminPay]
 *     summary: Yangi card yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                card_number:
 *                  type: string
 *                  example: 1111222233334444
 *                month:
 *                  type: string
 *                  example: 1204
 *                cvv:
 *                  type: string
 *                  example: 893
 *     responses:
 *       201:
 *         description: Card yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getCard", adminpayController.getCard);

/**
 * @swagger
 * /adminpay/getCard:
 *   get:
 *     tags: [AdminPay]
 *     summary: Barcha cardlani olish
 *     responses:
 *       201:
 *         description: Cardlar royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getCardById/:id", adminpayController.getCardById);
/**
 * @swagger
 * /adminpay/getCardById/{id}:
 *   get:
 *     summary: Cardni ID orqali olish
 *     tags: [AdminPay]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Topilgan card
 *       404:
 *         description: Card topilmadi
 */

router.put("/updateCard/:id", adminpayController.updateCard);
/**
 * @swagger
 * /adminpay/updateCard/{id}:
 *   put:
 *     summary: AdminPay yangilash
 *     tags: [AdminPay]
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
 *                card_number:
 *                  type: string
 *                  example: 1111222233334444
 *                month:
 *                  type: string
 *                  example: 1204
 *                cvv:
 *                  type: string
 *                  example: 893
 *     responses:
 *       200:
 *         description: Card yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */

router.delete("/deleteCard/:id", adminpayController.deleteCard);

/**
 * @swagger
 * /adminpay/deleteCard/{id}:
 *   delete:
 *     summary: AdminPay o'chirish
 *     tags: [AdminPay]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Card o'chirildi
 *       404:
 *         description: Card topilmadi
 */

module.exports = router;

