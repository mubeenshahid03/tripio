const express = require("express");
const { AuthController } = require("../../../controller");
const validateRequest = require("../../../middleware/validateRequest");
const { loginSchema, signUpSchema } = require("../../../validation/authSchema");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

// Login User
router.post("/login", AuthController.login);
router.post("/signup", AuthController.register)
router.post("/forgotPassword", AuthController.forgotPassword);
router.post("/resetPassword", AuthController.resetPassword);
router.get("/Profile",[checkPermission()], AuthController.userProfile);
router.post("/register", AuthController.register);
router.get("/getAllEmployees", AuthController.getAllEmployees);
router.post("/editUser", AuthController.editUser);
router.delete("/deleteUser/:_id", AuthController.deleteUser);
router.post("/verify/", AuthController.verification_code);
router.post("/sendMail/", AuthController.sendMail);

module.exports = router;
