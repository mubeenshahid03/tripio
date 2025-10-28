const { makeToken } = require("../../Helper/makeToken");
const { checkPassword, generateResetToken } = require("../../Helper/helper");
const DB = require("../../dbConfig/schema/schema");
const ENV = require("../../Helper/ENV/environment");
const sendMail = require("../../Helper/mailer");
const sendUniqueLinkMail = require("../../Helper/sendUniqueLinkMail");
const { hashString } = require("../../Helper/helper");
const { uploadImageInStorage } = require("../../Helper/fileUpload");
const AuthController = {
  // Registration - integrated done!
  async register(req, res) {
    try {
      const data = req.body;

      const existingUser = await DB.User.findOne({ email: data.email });

      if (existingUser) {
        return res.errorResponse(true, "Email already exists", 400);
      }

      const hashedPwd = hashString(data.password);

      const newUser = new DB.User({
        ...data,
        password: hashedPwd,
      });

      await newUser.save();

      const { token, userObject } = await makeToken(newUser);

      return res.successResponse(
        true,
        { token, userObject },
        "Registration Successful"
      );
    } catch (error) {
      console.log("registration: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await DB.User.findOne({ email });

      if (!user) return res.errorResponse(true, "Invalid email", 400);

      // match user password
      const isMatch = checkPassword(password, user.password);
      if (!isMatch) return res.errorResponse(true, "Invalid password", 400);

      // make authenticated token
      const { token, userObject } = await makeToken(user);

      return res.successResponse(true, { token, userObject }, "Login Success");
    } catch (error) {
      console.log("login: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async forgotPassword(req, res) {
    try {
      console.log(req.body, "req.body forgot password");

      const { email } = req.body;
      console.log(email, "email");

      // find user
      const user = await DB.User.findOne({ email });

      if (!user) return res.errorResponse(true, "Invalid email", 400);

      // Generate Random Number
      function generateRandomNumber() {
        const min = 1000;
        const max = 9999;
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      const randomNumber = generateRandomNumber();

      const resetLink = randomNumber;
      const mailOptions = {
        from: `${ENV.MAIL_USERNAME}`,
        to: email,
        subject: "Reset Your Password",
      };
      const replacements = {
        logoUrl: "https://ibb.co/P6PyHvp",
        User: user.name,
        verifyLink: resetLink,
      };
      sendMail(mailOptions, replacements);

      // Add Verification number in Db
      const result = await DB.User.findOneAndUpdate(
        { email: email },
        {
          $set: {
            verification_code: resetLink,
            verify_isActive: false,
          },
        },
        { new: true }
      );
      return res.successResponse(
        true,
        null,
        "Reset password email sent successfully"
      );
    } catch (error) {
      console.log("forgotPassword: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async resetPassword(req, res) {
    try {
      const { password, _id } = req.body;

      // find user
      const user = await DB.User.findOne({ _id });
      if (!user) return res.errorResponse(true, "Invalid user id", 400);

      const hashedPwd = hashString(password);
      user.password = hashedPwd;
      await user.save();

      const userObject = { ...user.toObject() };
      delete userObject.password;

      return res.successResponse(
        true,
        { userObject },
        "Password Reset Success"
      );
    } catch (error) {
      console.log("forgotPassword: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async userProfile(req, res) {
    try {
      const user = req.user;
      if (!user) return res.errorResponse(true, "Invalid user", 400);
      const userObject = user.toObject();
      delete userObject.password;

      return res.successResponse(
        false,
        { userObject },
        "Password Reset Success"
      );
    } catch (error) {
      console.log("forgotPassword: ", error);
      return res.errorResponse(false, error.message);
    }
  },

  async sendMail(req, res) {
    try {
      const _id = req.body._id;

      // find user
      const user = await DB.User.findOne({ _id });
      if (!user) return res.errorResponse(true, "Invalid user id", 400);

      function generateRandomNumber() {
        const min = 100000;
        const max = 999999;
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      const randomNumber = generateRandomNumber();
      const resetLink = randomNumber;
      const mailOptions = {
        from: `${ENV.MAIL_USERNAME}`,
        to: user.email,
        subject: "Welcome to Tenants System Here Are Your Login Credentials",
      };

      const replacements = {
        link: "https://tenants.abark.com.pk",
        User: user.name,
        verifyLink: resetLink,
        email: user.email,
      };
      sendUniqueLinkMail(mailOptions, replacements);

      return res.successResponse(true, "", "Email Send Success");
    } catch (error) {
      console.log("forgotPassword: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async getAllEmployees(req, res) {
    try {
      // find users
      const users = await DB.User.find({ role: "employee" })
        .populate("building")
        .populate("apartment");
      if (!users || users.length === 0)
        return res.errorResponse(false, "No employees present", 400);

      const userObjects = users.map((user) => {
        const userObject = user.toObject();
        delete userObject.password;
        return userObject;
      });

      return res.successResponse(
        false,
        { employees: userObjects },
        "Get All Employees data Success"
      );
    } catch (error) {
      console.log("getAllEmployees: ", error);
      return res.errorResponse(false, error.message);
    }
  },

  // Edit users
  async editUser(req, res) {
    try {
      const userId = req.body.user_id;
      const interest = req.body["interest[]"];
      const { location, gender } = req.body;
      const files = req.files?.image;
      let image = null;
      let updatedUser;

      const existingUser = await DB.User.findOne({ _id: userId });
      if (!existingUser) {
        return res.errorResponse(true, "Email doesn't exist", 400);
      }

      if (existingUser && files) {
        const imageUrl = await uploadImageInStorage(files, existingUser.name);
        image = imageUrl;
      }

      if (image && location && gender) {
        updatedUser = await DB.User.findOneAndUpdate(
          { _id: existingUser._id },
          { $set: { image, location, gender } },
          { new: true, upsert: true, useFindAndModify: false }
        );
      }

      if (existingUser && interest) {
        updatedUser = await DB.User.findOneAndUpdate(
          { _id: existingUser._id },
          { $set: { interest: interest } },
          { new: true, upsert: true, useFindAndModify: false }
        );
      }

      delete updatedUser.password;

      return res.successResponse(
        true,
        { userObject: updatedUser },
        "User updated successfully"
      );
    } catch (error) {
      console.log("editUser: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  // Delete Users
  async deleteUser(req, res) {
    try {
      const { _id } = req.params;
      const deleteUser = await DB.User.findByIdAndDelete(_id);
      if (!deleteUser) {
        return res.errorResponse(true, "Failed to Delete", 400);
      }

      return res.successResponse(
        true,
        { userObject: deleteUser },
        "Delete successfully"
      );
    } catch (error) {
      console.log("delete User: ", error);
      return res.errorResponse(true, error.message);
    }
  },

  async verification_code(req, res) {
    try {
      const { verification_code } = req.body;

      const PresentUser = await DB.User.findOne({
        verification_code: verification_code,
      });
      if (!PresentUser) {
        return res.errorResponse(true, "Wrong Verification Code", 400);
      }

      if (PresentUser.verify_isActive == "true") {
        return res.errorResponse(true, "Verification Code already used", 400);
      }

      const updateUser = await DB.User.findOneAndUpdate(
        { verification_code: verification_code },
        {
          $set: {
            verify_isActive: true,
          },
        },
        { new: true }
      );
      if (!updateUser) {
        return res.errorResponse(true, "Wrong Verification Code", 400);
      }

      return res.successResponse(
        true,
        { userObject: updateUser._id },
        "verify successfully"
      );
    } catch (error) {
      console.log("delete User: ", error);
      return res.errorResponse(true, error.message);
    }
  },
};

module.exports = AuthController;
