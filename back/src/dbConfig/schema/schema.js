const { default: mongoose } = require("mongoose");
const UserSchema = require("./users");
const GroupSchema = require("./groupSchema");
const CommentSchema = require("./commentsSchema");
const FeedBackSchema = require("./FeedBackSchema");
const LikeSchema = require("./likeSchema");
const FavoriteSchema = require("./favouriteSchema");
const ShareSchema = require("./shareSchema");
const PostSchema = require("./postSchema");
const RoomSchema = require("./roomSchema");
const DeviceSchema = require("./deviceSchema");
const NotificationSchema = require("./notificationSchema");
const PersonalChatSchema = require("./PersonalChats");

const DB = {
  User: mongoose.model("User", UserSchema),
  Groups: mongoose.model("Groups", GroupSchema),
  Comments: mongoose.model("Comments", CommentSchema),
  FeedBack: mongoose.model("FeedBack", FeedBackSchema),
  Like: mongoose.model("Like", LikeSchema),
  Favorite: mongoose.model("Favorite", FavoriteSchema),
  Share: mongoose.model("Share", ShareSchema),
  Post: mongoose.model("Post", PostSchema),
  Room: mongoose.model("Room", RoomSchema),
  Device: mongoose.model("Device", DeviceSchema),
  Notification: mongoose.model("Notification", NotificationSchema),
  PersonalChat: mongoose.model("PersonalChat", PersonalChatSchema)
};

module.exports = DB;
