const DB = require("../../dbConfig/schema/schema");
const { uploadImageInStorage } = require("../../Helper/fileUpload");
const sendNotification = require("../../Helper/sendPush");
const groupsController = {
  async createGroup(req, res) {
    try {
      const user = req?.user;
      const { name, about, interests, age, gender } = req?.body;
      const image = req?.files?.image;

      const existingGroup = await DB.Groups.findOne({
        user_id: user._id,
        name,
      });
      if (existingGroup) {
        return res.errorResponse(
          true,
          "Group name already exists for this user.",
          400
        );
      }

      const imageUrl = await uploadImageInStorage(image, user?.name);

      const newGroup = new DB.Groups({
        user_id: user._id,
        name,
        image: imageUrl,
        about,
        interests: interests.split(","),
        age,
        gender,
      });

      await newGroup.save();

      const room = new DB.Room({
        type: "group",
        group_id: newGroup._id,
        participants: [user._id],
      });

      await room.save();
      newGroup.room = room._id;
      await newGroup.save();

      const deviceUsers = await DB.Device.find();
      const deviceTokens = deviceUsers
        .map((device) => device.device_token)
        .filter(Boolean);

      if (deviceTokens.length > 0) {
        await Promise.all(
          deviceTokens.map((token) =>
            sendNotification(
              token,
              `${name} Group Created`,
              `${user?.name} has created a new group: ${name}. You can join now.`
            )
          )
        );
      }

      const notifications = deviceUsers.map((device) => ({
        user_id: device.user_id,
        title: "Group Created",
        body: `${user?.name} has created a new group: ${name}. You can join now.`,
      }));
      if (notifications.length > 0) {
        await DB.Notification.insertMany(notifications);
      }

      return res.successResponse(true, newGroup, "Group created successfully.");
    } catch (error) {
      console.error("Error creating group:", error);
      return res.errorResponse(true, "Error creating group.", 400);
    }
  },

  async updateGroup(req, res) {
    try {
      const { groupId } = req.params;
      const user = req?.user;

      const { name, about, interests, age, gender } = req.body;

      const image = req?.files?.image;
      if (!image) {
        return res.errorResponse(true, "please upload image");
      }

      const group = await DB.Groups.findById(groupId);
      if (!group) {
        return res.errorResponse(false, "Group not found.");
      }

      const existingGroup = await DB.Groups.findOne({
        user_id: user?._id,
        name,
        _id: { $ne: groupId },
      });
      if (existingGroup) {
        return res.errorResponse(
          false,
          "Group name already exists for this user."
        );
      }

      if (image) {
        const imageUrl = await uploadImageInStorage(image, user.name);
        group.image = imageUrl;
      }

      group.name = name || group.name;
      group.image = image ? group.image : null;
      group.about = about || group.about;
      group.interests = interests ? interests.split(",") : group.interests;
      group.age = age || group.age;
      group.gender = gender || group.gender;

      await group.save();
      return res.successResponse(true, group, "Group updated successfully.");
    } catch (error) {
      console.error("Error updating group:", error);
      return res.errorResponse(false, "Error updating group.");
    }
  },

  async deleteGroup(req, res) {
    try {
      const { groupId } = req.params;

      if (!groupId) {
        return res.errorResponse(false, "Group ID is required.");
      }

      const group = await DB.Groups.findById(groupId);
      if (!group) {
        return res.errorResponse(false, "Group not found.");
      }

      await group.deleteOne();
      return res.successResponse(true, null, "Group deleted successfully.");
    } catch (error) {
      console.error("Error deleting group:", error);
      return res.errorResponse(true, "Error deleting group.");
    }
  },

  async getGroup(req, res) {
    try {
      const { groupId } = req.params;

      const group = await DB.Groups.findById(groupId);
      if (!group) {
        return res.errorResponse(false, "Group not found.");
      }

      return res.successResponse(true, group);
    } catch (error) {
      console.error("Error fetching group:", error);
      return res.errorResponse(false, "Error fetching group.");
    }
  },

  async getAllGroups(req, res) {
    try {
      const groups = await DB.Groups.find()
        .populate({
          path: "user_id",
          select: "name email profile",
          options: { strictPopulate: false },
        })
        .populate({
          path: "groups",
          model: "Groups",
          options: { strictPopulate: false },
        })
        .populate({
          path: "room",
          model: "Room",
          options: { strictPopulate: false },
        })
        .sort({ createdAt: -1 });

      const totalGroupsCount = await DB.Groups.countDocuments();

      if (!groups || groups.length === 0) {
        return res.successResponse(
          false,
          {
            totalGroups: [],
            totalGroupsCount: 0,
            createdByMe: [],
            joinedByMe: [],
          },
          "No groups found."
        );
      }

      const userIdStr = req.user._id.toString();

      const totalGroups = [];
      const createdByMe = [];
      const joinedByMe = [];

      groups.forEach((group) => {
        const formattedGroup = group.toObject();

        formattedGroup.user_id = formattedGroup.user_id || {};
        formattedGroup.room = formattedGroup.room || { participants: [] };

        const isCreatedByMe =
          formattedGroup.user_id._id?.toString() === userIdStr;
        const participants = Array.isArray(formattedGroup.room.participants)
          ? formattedGroup.room.participants.map((p) => p?.toString())
          : [];

        const isJoined = participants.includes(userIdStr);

        // ✅ Add 'joined' flag to each group
        formattedGroup.joined = isJoined;

        totalGroups.push(formattedGroup);
        if (isCreatedByMe) createdByMe.push(formattedGroup);
        if (isJoined) joinedByMe.push(formattedGroup);
      });

      return res.successResponse(
        false,
        {
          totalGroups,
          totalGroupsCount,
          createdByMe,
          joinedByMe,
        },
        "Groups fetched successfully."
      );
    } catch (error) {
      console.error("Error fetching groups:", error);
      return res.errorResponse(false, "Error fetching groups.");
    }
  },

  async getGroupsByUser(req, res) {
    try {
      const user = req?.user;
      const { page = 1, limit = 10 } = req.query;

      if (!user || !user._id) {
        return res.errorResponse(false, "User ID is required.");
      }

      const groups = await DB.Groups.find({ user_id: user._id })
        .skip((page - 1) * limit)
        .limit(parseInt(limit));

      const total = await DB.Groups.countDocuments({ user_id: user._id });

      const responseData = {
        data: groups,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / limit),
        },
      };

      return res.successResponse(
        false,
        responseData,
        "Groups fetched successfully."
      );
    } catch (error) {
      console.error("Error fetching groups by user:", error);
      return res.errorResponse(false, "Error fetching groups by user.", 400);
    }
  },

  async joinGroup(req, res) {
    try {
      const { groupId } = req.params;
      const user = req?.user;

      const group = await DB.Groups.findById(groupId);
      if (!group) {
        return res.errorResponse(false, "Group not found.");
      }

      const room = await DB.Room.findOne({
        type: "group",
        group_id: group._id,
      });

      if (!room) {
        return res.errorResponse(false, "Room not found for this group.");
      }

      const alreadyJoined = room.participants.some(
        (participant) => participant.toString() === user._id.toString()
      );
      if (alreadyJoined) {
        return res.errorResponse(true, "You have already joined this group.", 400);
      }

      room.participants.push(user._id);
      await room.save();

      return res.successResponse(true, null, "Joined group successfully.");
    } catch (error) {
      console.error("Error joining group:", error);
      return res.errorResponse(false, "Error joining group.");
    }
  },
};

module.exports = groupsController;
