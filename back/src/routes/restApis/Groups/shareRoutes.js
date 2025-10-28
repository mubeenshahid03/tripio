const express = require("express");
const shareController = require("../../../controller/GroupsStats/shareController");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

router.post("/", [checkPermission()], shareController.createShare);

module.exports = router;