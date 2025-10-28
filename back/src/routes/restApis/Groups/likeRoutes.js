const express = require("express");
const likeController = require("../../../controller/GroupsStats/likeController");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

router.post("/", [checkPermission()], likeController.createLike);

module.exports = router;