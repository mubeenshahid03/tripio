const DB = require("../../dbConfig/schema/schema");

const groupsController = {
  async createComment(req, res) {
    try {
      const { post_id, content, parent_id } = req.body;
      const user_id = req.user?._id;
      if (!post_id || !content) {
        return res
          .status(400)
          .json({ message: "post_id and content are required" });
      }
      const comment = await DB.Comments.create({
        user_id,
        post_id,
        content,
        parent_id: parent_id || null,
      });
      res.status(201).json({ message: "Comment created", comment });
    } catch (err) {
      res
        .status(500)
        .json({ message: "Error creating comment", error: err.message });
    }
  },

  async favoriteComment(req, res) {
    try {
      const { comment_id, like } = req.body;
      if (!comment_id || typeof like !== "boolean") {
        return res
          .status(400)
          .json({ message: "comment_id and like(boolean) are required" });
      }
      const comment = await DB.Comments.findById(comment_id);
      if (!comment)
        return res.status(404).json({ message: "Comment not found" });
      comment.likes = like ? comment.likes + 1 : Math.max(comment.likes - 1, 0);
      await comment.save();
      res.json({ message: like ? "Liked" : "Unliked", likes: comment.likes });
    } catch (err) {
      res
        .status(500)
        .json({ message: "Error updating like", error: err.message });
    }
  },

  async ShareGroup(req, res) {
    try {
      const { group_id } = req.body;
      const user_id = req.user?._id;
      if (!group_id) {
        return res.status(400).json({ message: "group_id is required" });
      }
      const group = await DB.Groups.findById(group_id);
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      group.share += 1;
      await group.save();
      res
        .status(200)
        .json({
          message: "Group shared successfully",
          shareCount: group.share,
        });
    } catch (error) {
      console.error("Error sharing group:", error);
      return res.status(500).json({ message: "Error sharing group." });
    }
  },

  async likeComment(req, res) {
    try {
      const user_id = req.user?._id;
      const { comment_id, post_id } = req.body;
      if (!comment_id || !post_id) {
        return res.status(400).json({ message: "comment_id and post_id are required" });
      }
      const comment = await DB.Comments.findById(comment_id);
      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }
      comment.likes += 1;
      await comment.save();
      res.json({ message: "Liked", likes: comment.likes });
    } catch (err) {
      res.status(500).json({ message: "Error liking comment", error: err.message });
    }
  },

  async unlikeComment(req, res) {
    try {
      const { comment_id } = req.body;
      if (!comment_id) {
        return res.status(400).json({ message: "comment_id is required" });
      }
      const comment = await DB.Comments.findById(comment_id);
      if (!comment)
        return res.status(404).json({ message: "Comment not found" });
      comment.likes = Math.max(comment.likes - 1, 0);
      await comment.save();
      res.json({ message: "Unliked", likes: comment.likes });
    } catch (err) {
      res
        .status(500)
        .json({ message: "Error unliking comment", error: err.message });
    }
  },
};

module.exports = groupsController;
