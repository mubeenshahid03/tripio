const express = require("express");
const { checkPermission } = require("../../../middleware/checkPermission");
const GroupsStatsController = require("../../../controller/GroupsStats/GroupsStatsController");

const router = express.Router();

// Comment Routes
router.post(
  "/comment/create",
  [checkPermission()],
  GroupsStatsController.createComment
);

// Like Routes
router.post(
  "/comment/like",
  [checkPermission()],
  GroupsStatsController.likeComment
);
router.post(
  "/comment/unlike",
  [checkPermission()],
  GroupsStatsController.unlikeComment
);

// Favorite Routes
router.post(
  "/comment/favorite",
  [checkPermission()],
  GroupsStatsController.favoriteComment
);

// Share Routes
router.post(
  "/comment/share",
  [checkPermission()],
  GroupsStatsController.ShareGroup
);

module.exports = router;
