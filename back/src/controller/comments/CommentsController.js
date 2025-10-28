const DB = require("../../dbConfig/schema/schema");

const CommentsController = {
  createComment: async (req, res) => {
    const { _id } = req.user;
    const user_id = _id;
    if (!user_id) {
      return res.errorResponse(true, "User not found", 404);
    }
    const { post_id, content, parent_id } = req.body;

    const checkPost = await DB.Post.findById(post_id);
    if (!checkPost) {
      return res.errorResponse(true, "Post not found", 404);
    }

    const comment = await DB.Comments.create({
      post_id,
      user_id,
      content,
      parent_id: parent_id || null,
    });

    // Populate user data with user_id when returning the created comment
    const populatedComment = await DB.Comments.findById(comment._id).populate("user_id", "name profile_image");
    return res.successResponse(true, populatedComment, "Comment created successfully");
  },

  getCommentsByPost: async (req, res) => {
    const { post_id } = req.params;

    const checkPost = await DB.Post.findById(post_id);
    if (!checkPost) {
      return res.errorResponse(true, "Post not found", 404);
    }

    // Populate user data for each comment
    const comments = await DB.Comments.find({ post_id }).populate("user_id", "name profile_image");
    return res.successResponse(
      false,
      comments,
      "Comments retrieved successfully"
    );
  },
  getCommentsByUser: async (req, res) => {
    const { user_id } = req.user;
    const comments = await DB.Comments.find({ user_id });
    return res.successResponse(
      true,
      comments,
      "Comments retrieved successfully"
    );
  },
  getCommentById: async (req, res) => {
    const { comment_id } = req.params;
    const comment = await DB.Comments.findById(comment_id);
    return res.successResponse(true, comment, "Comment retrieved successfully");
  },
};

module.exports = CommentsController;
