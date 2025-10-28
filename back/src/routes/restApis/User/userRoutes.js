const express = require("express")
const { checkPermission } = require("../../../middleware/checkPermission");
const { UserController } = require("../../../controller");

const router = express.Router();

router.put("/profile", [checkPermission()], UserController.updateProfile);
router.put("/password", [checkPermission()], UserController.updatePassword);
router.put("/interests", [checkPermission()], UserController.updateInterests);

module.exports = router;