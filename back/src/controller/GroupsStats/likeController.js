const DB = require("../../dbConfig/schema/schema");

const likeController = {
  createLike: async (req, res) => {
    const user_id = req.user?._id;
    const { post_id } = req.body;

    if (!post_id) {
      return res.errorResponse(true, "Post ID is required", 400);
    }

    const checkPost = await DB.Post.findById(post_id);
    if (!checkPost) {
      return res.errorResponse(true, "Post not found", 404);
    }

    const checkLike = await DB.Like.findOne({ post_id, user_id });
    if (checkLike) {
      const unLike = await DB.Like.findOneAndUpdate(
        { post_id, user_id },
        { like: false }
      );
      return res.successResponse(true, unLike, "Like removed successfully");
    }

    const like = await DB.Like.create({ post_id, user_id });
    return res.successResponse(false, like, "Like created successfully");
  },
};

module.exports = likeController;
