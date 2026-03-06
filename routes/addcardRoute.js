const express = require("express");
const router = express.Router();
const addcardController = require("../controller/addcardController");

/**
 * @swagger
 * tags:
 *   name: Card
 *   description: LogIn
 */

router.post("/createCard", addcardController.createCard);

/**
 * @swagger
 * /card/createCard:
 *   post:
 *     tags: [Card]
 *     summary: Yangi card yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                url:
 *                  type: string
 *                title:
 *                  type: string
 *                price:
 *                  type: string
 *     responses:
 *       201:
 *         description: Card yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getCard", addcardController.getCard);

/**
 * @swagger
 * /card/getCard:
 *   get:
 *     tags: [Card]
 *     summary: Barcha cardlani olish
 *     responses:
 *       201:
 *         description: Cardlar royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getCardById/:id", addcardController.getCardById);
/**
 * @swagger
 * /card/getCardById/{id}:
 *   get:
 *     summary: Cardni ID orqali olish
 *     tags: [Card]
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

router.put("/updateCard/:id", addcardController.updateCard);
/**
 * @swagger
 * /card/updateCard/{id}:
 *   put:
 *     summary: Card yangilash
 *     tags: [Card]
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
 *                url:
 *                  type: string
 *                title:
 *                  type: string
 *                price:
 *                  type: string
 *     responses:
 *       200:
 *         description: Card yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */

router.delete("/deleteCard/:id", addcardController.deleteCard);

/**
 * @swagger
 * /card/deleteCard/{id}:
 *   delete:
 *     summary: Card o'chirish
 *     tags: [Card]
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

