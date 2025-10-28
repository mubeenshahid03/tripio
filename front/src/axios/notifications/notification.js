import axios from "../axios";

class Routes {
  async getNotifications() {
    const response = await axios.get("/notifications/");
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async markAsRead(notificationId) {
    const response = await axios.post(`/notifications/${notificationId}/read`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async deleteNotification(notificationId) {
    const response = await axios.delete(`/notifications/${notificationId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async registerDevice(deviceToken) {
    const response = await axios.post("/notifications/register", { deviceToken });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
}

export default new Routes();