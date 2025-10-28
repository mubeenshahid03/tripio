const express = require("express");
const { checkPermission } = require("../../../middleware/checkPermission");
const FeddBackController = require("../../../controller/Feedback/FeedBackController");
const router = express.Router();

router.post("/create", [checkPermission()], FeddBackController.createFeedback);
router.get("/all", [checkPermission()], FeddBackController.getFeedback);

module.exports = router;
