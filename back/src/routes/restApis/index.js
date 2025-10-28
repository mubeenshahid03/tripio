const express = require("express");
const authRoutes = require("./Auth/authRoutes");
const groupsRoutes = require("./Groups/groupsRoutes");
const groupsStatsRoutes = require("./Groups/groupStatsRoutes");
const feedbackRoutes = require("./Groups/feedbackRoutes");
const likeRoutes = require("./Groups/likeRoutes");
const favoriteRoutes = require("./Groups/favoriteRoutes");
const shareRoutes = require("./Groups/shareRoutes");
const userRoutes = require("./User/userRoutes");
const postRoutes = require("./Post/postRoutes");
const commentsRoutes = require("./Comments/commentsRoutes");
const chatsRoutes = require("./chats/chatsRoutes");
const notificationRoutes = require("./notification/notificationRoutes");
const PersonalChatsRoutes = require("./chats/PersonalChatsRoutes");
const { jsonResponseFormat } = require("../../middleware/jsonResponseFormat");

const router = express.Router();

router.use(jsonResponseFormat);

router.use("/auth/", authRoutes);
router.use("/groups", groupsRoutes);
router.use("/groups-stats", groupsStatsRoutes);
router.use("/feedback", feedbackRoutes);
router.use("/like", likeRoutes);
router.use("/favorite", favoriteRoutes);
router.use("/share", shareRoutes);
router.use("/user", userRoutes);
router.use("/posts", postRoutes);
router.use("/comments", commentsRoutes);
router.use("/chats", chatsRoutes);
router.use("/notifications", notificationRoutes);
router.use("/personal-chats", PersonalChatsRoutes);

module.exports = router;
