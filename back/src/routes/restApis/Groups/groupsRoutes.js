const express = require("express");
const GroupsController = require("../../../controller/Groups/groupsController");
const { checkPermission } = require("../../../middleware/checkPermission");

const router = express.Router();

router.post("/create", [checkPermission()], GroupsController.createGroup);

router.put(
  "/update/:groupId",
  [checkPermission()],
  GroupsController.updateGroup
);

router.delete(
  "/delete/:groupId",
  [checkPermission()],
  GroupsController.deleteGroup
);

router.get("/get/:groupId", [checkPermission()], GroupsController.getGroup);

router.get("/getAll", [checkPermission()], GroupsController.getAllGroups);

router.get("/getByUser", [checkPermission()], GroupsController.getGroupsByUser);

router.post("/join/:groupId", [checkPermission()], GroupsController.joinGroup);

module.exports = router;
