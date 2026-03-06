const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

/**
 * @swagger
 * tags:
 *   name: User
 *   description: LogIn
 */

router.post("/createUser", userController.createUser);

/**
 * @swagger
 * /user/createUser:
 *   post:
 *     tags: [User]
 *     summary: Yangi user yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                username:
 *                  type: string
 *                email:
 *                  type: string
 *                  format: email
 *                password:
 *                  type: string
 *                url:
 *                  type: string
 *     responses:
 *       201:
 *         description: User yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal input data
 */

router.get("/getUser", userController.getUser);

/**
 * @swagger
 * /user/getUser:
 *   get:
 *     tags: [User]
 *     summary: Barcha userlani olish
 *     responses:
 *       201:
 *         description: Userlar royhati
 *       500:
 *         description: Internal input data
 */

router.get("/getUserById/:id", userController.getUserById);
/**
 * @swagger
 * /user/getUserById/{id}:
 *   get:
 *     summary: Userni ID orqali olish
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Topilgan User
 *       404:
 *         description: User topilmadi
 */

router.put("/updateUser/:id", userController.updateUser);
/**
 * @swagger
 * /user/UpdateUser/{id}:
 *   put:
 *     summary: User yangilash
 *     tags: [User]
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
 *                username:
 *                  type: string
 *                email:
 *                  type: string
 *                  format: email
 *                password:
 *                  type: string
 *                url:
 *                  type: string
 *     responses:
 *       200:
 *         description: User yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */


router.delete("/deleteUser/:id", userController.deleteUser);

/**
 * @swagger
 * /user/deleteUser/{id}:
 *   delete:
 *     summary: User o'chirish
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User o'chirildi
 *       404:
 *         description: User topilmadi
 */



module.exports = router;

