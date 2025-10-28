const express = require("express");
const router = express.Router();
const { CommentsController } = require("../../../controller/index");
const { checkPermission } = require("../../../middleware/checkPermission");

router.post("/create", [checkPermission()], CommentsController.createComment);

router.get(
  "/get-by-post/:post_id",
  [checkPermission()],
  CommentsController.getCommentsByPost
);

router.get(
  "/get-by-user",
  [checkPermission()],
  CommentsController.getCommentsByUser
);

router.get(
  "/get-by-id/:comment_id",
  [checkPermission()],
  CommentsController.getCommentById
);

module.exports = router;
