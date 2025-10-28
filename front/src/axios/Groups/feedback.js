import axios from "../axios"

class Routes {

  async createFeedback(data) {
    const response = await axios.post("/feedback/create", data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getAllFeedback() {
    const response = await axios.get("/feedback/all");
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
}

export default new Routes();