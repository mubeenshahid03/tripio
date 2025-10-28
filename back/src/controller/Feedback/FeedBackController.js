const DB = require("../../dbConfig/schema/schema");
const FeedBackController = {
  async createFeedback(req, res) {
    try {
      const { post_id, comment, stars } = req.body;
      const user_id = req.user._id;
      const starsNumber = Number(stars);

      if (!user_id || !post_id || isNaN(starsNumber)) {
        return res.errorResponse(true, "Missing required fields.", 400);
      }

      const checkPost = await DB.Post.findById(post_id);
      if (!checkPost) {
        return res.errorResponse(true, "Post not found.", 404);
      }

      const feedback = await DB.FeedBack.create({
        user_id,
        post_id,
        comment,
        stars: starsNumber,
      });

      return res.successResponse(
        true,
        feedback,
        "Feedback created successfully."
      );
    } catch (error) {
      return res.errorResponse(true, "Error creating feedback.", error);
    }
  },

  async getFeedback(req, res) {
    try {
      const user_id = req.user._id;
      if (!user_id) {
        return res.errorResponse(true, "User ID is required.", 400);
      }
      const feedbacks = await DB.FeedBack.find({ user_id: user_id })
        .sort({ createdAt: -1 })
        .populate("user_id", "name email _id image")
        .populate("post_id", "_id title");
      return res.successResponse(
        false,
        feedbacks,
        "Feedbacks retrieved successfully"
      );
    } catch (error) {
      return res.errorResponse(true, "Error fetching feedbacks.", error);
    }
  },
};

module.exports = FeedBackController;
