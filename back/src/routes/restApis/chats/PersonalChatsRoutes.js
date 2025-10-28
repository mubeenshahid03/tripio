const express = require("express");
const router = express.Router();
const { PersonalChatsController } = require("../../../controller");
const { checkPermission } = require("../../../middleware/checkPermission");

router.post(
    "/send-request",
    [checkPermission()],
    PersonalChatsController.sendChatRequest
);

router.post(
    "/accept-request",
    [checkPermission()],
    PersonalChatsController.acceptRequest
);

router.post(
    "/reject-request",
    [checkPermission()],
    PersonalChatsController.rejectRequest
);
router.get(
    "/history",
    [checkPermission()],
    PersonalChatsController.getChatHistory
);
router.delete(
    "/delete/:chatId",
    [checkPermission()],
    PersonalChatsController.deleteChat
);

router.get(
    "/pending-requests",
    [checkPermission()],
    PersonalChatsController.getPersonalChatRequests
);

module.exports = router;