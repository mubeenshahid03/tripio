const DB = require("../../dbConfig/schema/schema");
const ENV = require("../../Helper/ENV/environment");
const { uploadImageInStorage } = require("../../Helper/fileUpload");
const { checkPassword, hashString } = require("../../Helper/helper");

const UserController = {

    async updateProfile(req, res) {
        try {
            const { user } = req;
            const { image } = req.files;
            const { name, birth, gender, location, interests } = req.body;

            if (image) {
                const imageUrl = await uploadImageInStorage(image, user?.name);
                user.image = imageUrl;
            }

            const updatedUser = await DB.User.findByIdAndUpdate(user._id, {
                name: name || user.name,
                birth: birth || user.birth,
                gender: gender || user.gender,
                location: location || user.location,
                interests: interests ? interests.split(",") : user.interests,
                image: image ? user?.image : user.image
            }, { new: true });

            delete updatedUser.password; 
            delete updatedUser.token;
            delete updatedUser.createdAt;
            delete updatedUser.updatedAt;
            delete updatedUser.isVerified;
            delete updatedUser.otp;
            delete updatedUser.otpExpiresIn;


            return res.successResponse(true, updatedUser, "Profile updated successfully");

        } catch (error) {
            return res.errorResponse(true, error.message);
        }
    },

    async updatePassword(req, res) {
        try {
            const { user } = req;
            const { oldPassword, newPassword } = req.body;

            const isPasswordCorrect = checkPassword(oldPassword, user.password);
            if (!isPasswordCorrect) {
                return res.errorResponse(true, "Old password is incorrect");
            }

            const hashedPassword = hashString(newPassword);
            await DB.User.findByIdAndUpdate(user._id, { password: hashedPassword }, { new: true });

            return res.successResponse(true, null, "Password updated successfully");

        } catch (error) {
            return res.errorResponse(true, error.message);
        }
    },

    async updateInterests(req, res) {
        try {
            const { user } = req;
            const { interests } = req.body;

            const updatedUser = await DB.User.findByIdAndUpdate(user._id, { interests }, { new: true });
            return res.successResponse(true, updatedUser, "Interests updated successfully");

        } catch (error) {
            return res.errorResponse(false, error.message);
        }
    }
}

module.exports = UserController;
