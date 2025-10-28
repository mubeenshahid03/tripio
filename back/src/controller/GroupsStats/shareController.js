const DB = require("../../dbConfig/schema/schema");

const shareController = {
  createShare: async (req, res) => {
    const user_id = req.user?._id;
    const { post_id } = req.body;

    if (!post_id) {
      return res.errorResponse(true, "Post ID is required", 400);
    }

    const checkPost = await DB.Post.findById(post_id);
    if (!checkPost) {
      return res.errorResponse(true, "Post not found", 404);
    }

    const checkShare = await DB.Share.findOne({ post_id, user_id });
    if (checkShare) {
      const unShare = await DB.Share.findOneAndUpdate(
        { post_id, user_id },
        { share: false }
      );
      return res.successResponse(true, unShare, "Post unshared successfully");
    }

    const share = await DB.Share.create({ post_id, user_id });
    return res.successResponse(false, share, "Post shared successfully");
  },
};

module.exports = shareController;
