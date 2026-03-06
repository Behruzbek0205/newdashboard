const express = require("express");
const router = express.Router();
const priceController = require("../controller/priceController");

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: product page
 */

router.post("/createProduct", priceController.createProduct);

/**
 * @swagger
 * /product/createProduct:
 *   post:
 *     tags: [Product]
 *     summary: Yangi product qoshish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                title:
 *                  type: string
 *                image:
 *                  type: string
 *                price:
 *                  type: string
 *     responses:
 *       201:
 *         description: Product yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getProduct", priceController.getProduct);

/**
 * @swagger
 * /product/getProduct:
 *   get:
 *     tags: [Product]
 *     summary: Barcha userlani olish
 *     responses:
 *       201:
 *         description: Productlarni royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getProductById/:id", priceController.getProductById);
/**
 * @swagger
 * /product/getProductById/{id}:
 *   get:
 *     summary: Productni ID orqali olish
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Topilgan product
 *       404:
 *         description: Product topilmadi
 */

router.put("/updateProduct/:id", priceController.updateProduct);
/**
 * @swagger
 * /product/updateProduct/{id}:
 *   put:
 *     summary: Product yangilash
 *     tags: [Product]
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
 *                image:
 *                  type: string
 *                price:
 *                  type: string
 *     responses:
 *       200:
 *         description: Product yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */

router.delete("/deleteProduct/:id", priceController.deleteProduct);

/**
 * @swagger
 * /product/deleteProduct/{id}:
 *   delete:
 *     summary: Product o'chirish
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product o'chirildi
 *       404:
 *         description: Product topilmadi
 */

module.exports = router;

