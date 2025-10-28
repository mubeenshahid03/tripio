const { generateAccessToken } = require("./helper");

exports.makeToken = async (user, expire_at = "365d") => {
  let userObject = {
    ...user._doc,
    id: user._id,
  };

  delete userObject.password;
  delete userObject._id;

  const tokenObject = {
    id: user._id,
    email: user.email,
    name: user.name,
    image: user.image,
    location: user.location,
    gender: user.gender,
    birth: user.birth,
    interest: user.interest,
  };

  const token = generateAccessToken(tokenObject, expire_at);
  return { token, userObject };
};
