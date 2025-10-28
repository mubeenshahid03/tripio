const express = require("express");
const router = express.Router();
const { ChatsController } = require("../../../controller");
const { checkPermission } = require("../../../middleware/checkPermission");

router.post("/send-request/:receiverId", ChatsController.sendChatRequest);
router.post("/accept-request/:roomId", ChatsController.acceptChatRequest);
router.post("/send-message/:roomId", ChatsController.sendMessage);
router.get("/history/:roomId", ChatsController.getChatHistory);
router.get("/getJoinedRoomByUser", [checkPermission()],  ChatsController.getJoinedRoomByUser);

module.exports = router;
