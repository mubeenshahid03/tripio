const express = require("express");
const favoriteController = require("../../../controller/GroupsStats/favoriteController");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

router.post("/", [checkPermission()], favoriteController.createFavorite);

module.exports = router;
