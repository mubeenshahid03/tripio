const DB = require("../../dbConfig/schema/schema");

const favoriteController = {
  createFavorite: async (req, res) => {
    const user_id = req.user?._id;
    const { post_id } = req.body;

    if (!post_id) {
      return res.errorResponse(true, "Post ID is required", 400);
    }

    const checkPost = await DB.Post.findById(post_id);
    if (!checkPost) {
      return res.errorResponse(true, "Post not found", 404);
    }

    const checkFavorite = await DB.Favorite.findOne({ post_id, user_id });
    if (checkFavorite) {
      const unFavorite = await DB.Favorite.findOneAndUpdate(
        { post_id, user_id },
        { favorite: false }
      );
      return res.successResponse(
        true,
        unFavorite,
        "Post unfavorited successfully"
      );
    }

    const favorite = await DB.Favorite.create({ post_id, user_id });
    return res.successResponse(false, favorite, "Post favorited successfully");
  },
};

module.exports = favoriteController;
