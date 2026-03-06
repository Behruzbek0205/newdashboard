const express = require("express");
const router = express.Router();
const adminController = require("../controller/adminController");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin logIn
 */

router.post("/createAdmin", adminController.createAdmin);

/**
 * @swagger
 * /admin/createAdmin:
 *   post:
 *     tags: [Admin]
 *     summary: Yangi admin yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                firstname:
 *                  type: string
 *                lastname:
 *                  type: string
 *                email_address:
 *                  type: string
 *                  format: email
 *                password:
 *                  type: string
 *                phone_number:
 *                  type: string
 *                url:
 *                  type: string
 *     responses:
 *       201:
 *         description: Admin yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getAdmin", adminController.getAdmin);

/**
 * @swagger
 * /admin/getAdmin:
 *   get:
 *     tags: [Admin]
 *     summary: Barcha adminlar olish
 *     responses:
 *       201:
 *         description: Adminlar royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getAdminById/:id", adminController.getAdminById);
/**
 * @swagger
 * /admin/getAdminById/{id}:
 *   get:
 *     summary: Admin ID orqali olish
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Topilgan Admin
 *       404:
 *         description: Admin topilmadi
 */

router.put("/updateAdmin/:id", adminController.updateAdmin);
/**
 * @swagger
 * /admin/updateAdmin/{id}:
 *   put:
 *     summary: Admin yangilash
 *     tags: [Admin]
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
 *                firstname:
 *                  type: string
 *                lastname:
 *                  type: string
 *                email_address:
 *                  type: string
 *                  format: email
 *                password:
 *                  type: string
 *                phone_number:
 *                  type: string
 *                url:
 *                  type: string
 *     responses:
 *       200:
 *         description: Admin yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */

router.delete("/deleteAdmin/:id", adminController.deleteAdmin);

/**
 * @swagger
 * /admin/deleteAdmin/{id}:
 *   delete:
 *     summary: Admin o'chirish
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admin o'chirildi
 *       404:
 *         description: Admin topilmadi
 */

module.exports = router;

