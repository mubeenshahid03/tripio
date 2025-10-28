const admin = require("../../firebase-admin");
 const sendNotification = async (token, title, body) => {
  const message = {
    notification: {
      title,
      body,
    },
    token,
  };

  try {
    const res = await admin.messaging().send(message);
    console.log("Successfully sent message:", res);
  } catch (error) {
    console.error("Error sending message:", error);
  }
};

module.exports = sendNotification;