const express = require("express");
const { checkPermission } = require("../../../middleware/checkPermission");
const { PostController } = require("../../../controller");
const router = express.Router();

router.post("/create", [checkPermission()], PostController.createPost);
router.put("/update/:postId", [checkPermission()], PostController.updatePost);
router.delete(
  "/delete/:postId",
  [checkPermission()],
  PostController.deletePost
);
router.get("/get/:postId", [checkPermission()], PostController.getPost);
router.get("/getAll", [checkPermission()], PostController.getAllPosts);
router.get(
  "/getAllWithStats",
  [checkPermission()],
  PostController.getAllPostsWithStats
);

module.exports = router;
