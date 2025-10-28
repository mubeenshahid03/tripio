const express = require('express');
const router = express.Router();
const { getNotifications, markNotificationAsRead, registerDevice } = require('../../../controller/Notifications/notificationsController');
const { checkPermission } = require("../../../middleware/checkPermission");

router.get('/', [checkPermission()], getNotifications);
router.post('/:id/read', [checkPermission()], markNotificationAsRead);
router.post('/register', [checkPermission()], registerDevice);

module.exports = router;