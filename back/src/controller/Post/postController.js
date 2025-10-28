const DB = require("../../dbConfig/schema/schema");
const { uploadImageInStorage } = require("../../Helper/fileUpload");
const sendNotification = require("../../Helper/sendPush");

const PostController = {
  async createPost(req, res) {
    try {
      const { user } = req;
      const { title, content } = req.body;
      const { image } = req.files;

      if (!content && !image && !title) {
        return res.errorResponse(true, "Content, image and title are required");
      }

      const checkPost = await DB.Post.findOne({
        user_id: user._id,
        title: title,
      });

      if (checkPost) {
        return res.errorResponse(true, "Post already exists with this title");
      }

      const imageUrl = await uploadImageInStorage(image, user?.name);

      const newPost = new DB.Post({
        user_id: user._id,
        title,
        content,
        image: imageUrl,
      });

      await newPost.save();

      const deviceUsers = await DB.Device.find();
      const deviceTokens = deviceUsers
        .map((device) => device.device_token)
        .filter(Boolean);
      if (deviceTokens.length > 0) {
        await Promise.all(
          deviceTokens.map((token) =>
            sendNotification(
              token,
              `${user.name} created a new post`,
              `${user.name} has created a new post: ${title}. You can check it out now.`
            )
          )
        );
      }

      const notifications = deviceUsers.map(device => ({
        user_id: device.user_id,
        title: `${title} Post Created`,
        body: `${user?.name} has created a new group: ${title}. You can Check It.`,
      }));
      await DB.Notification.insertMany(notifications);
      return res.successResponse(true, newPost, "Post created successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async updatePost(req, res) {
    try {
      const { user } = req;
      const { postId } = req.params;
      const { title, content } = req.body;
      const { image } = req.files;

      const post = await DB.Post.findById(postId);

      if (!post) {
        return res.errorResponse(true, "Post not found");
      }

      if (image) {
        const imageUrl = await uploadImageInStorage(image, user?.name);
        post.image = imageUrl;
      }

      post.title = title || post.title;
      post.content = content || post.content;

      const updatedPost = await post.save();

      return res.successResponse(
        true,
        updatedPost,
        "Post updated successfully"
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async deletePost(req, res) {
    try {
      const { user } = req;
      const { postId } = req.params;
      const post = await DB.Post.findOne({
        user_id: user._id,
        _id: postId,
      });

      if (!post) {
        return res.errorResponse(true, "Post not found");
      }

      const isDelete = await DB.Post.findOneAndDelete({
        user_id: user._id,
        _id: postId,
      });

      if (!isDelete) {
        return res.errorResponse(true, "Post deletion failed");
      }

      return res.successResponse(true, null, "Post deleted successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async getPost(req, res) {
    try {
      const { user } = req;
      const { postId } = req.params;
      const post = await DB.Post.findOne({
        user_id: user._id,
        _id: postId,
      })
        .populate("user", "name image")
        .populate("group", "name image");

      if (!post) {
        return res.errorResponse(true, "Post not found");
      }

      return res.successResponse(true, post, "Post retrieved successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async getAllPosts(req, res) {
    try {
      const { user } = req;
      const posts = await DB.Post.find({ user_id: user._id }).sort({
        createdAt: -1,
      });

      return res.successResponse(false, posts, "Posts retrieved successfully");
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },

  async getAllPostsWithStats(req, res) {
    try {
      const posts = await DB.Post.find({})
        .populate({
          path: "user_id",
          select: "name image email",
          options: { strictPopulate: false },
        })
        .sort({ createdAt: -1 });

      if (!posts || posts.length === 0) {
        return res.successResponse(false, { data: [] }, "No posts found.");
      }

      const postsWithStats = await Promise.all(
        posts.map(async (post) => {
          const postId = post._id;

          const [comments, likes, shares, favorites, feedback] =
            await Promise.all([
              DB.Comments.find({ post_id: postId }).populate({
                path: "user_id",
                select: "name image email",
                options: { strictPopulate: false },
              }),
              DB.Like.find({ post_id: postId }),
              DB.Share.find({ post_id: postId }),
              DB.Favorite.find({ post_id: postId }),
              DB.FeedBack.find({ post_id: postId }),
            ]);

          const formattedPost = post.toObject();
          // Attach user data to each comment
          formattedPost.comments = (comments || []).map(comment => {
            const commentObj = comment.toObject();
            commentObj.userData = comment.user_id || {};
            return commentObj;
          });
          formattedPost.commentsCount = comments?.length || 0;
          formattedPost.likes = likes || [];
          formattedPost.likesCount = likes?.length || 0;
          formattedPost.shares = shares || [];
          formattedPost.sharesCount = shares?.length || 0;
          formattedPost.favorites = favorites || [];
          formattedPost.favoritesCount = favorites?.length || 0;
          formattedPost.feedback = feedback || [];
          formattedPost.feedbackCount = feedback?.length || 0;

          // Ensure user_id is always an object with user data
          formattedPost.userData = formattedPost.user_id || {};

          return formattedPost;
        })
      );

      const responseData = {
        data: postsWithStats,
      };

      return res.successResponse(
        false,
        responseData,
        "Posts fetched successfully."
      );
    } catch (error) {
      return res.errorResponse(true, error.message);
    }
  },
};

module.exports = PostController;
