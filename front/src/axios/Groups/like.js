import axios from "../axios";

class Routes {
  async createLike(data) {
    const response = await axios.post("/like/", data);
    return response.data;
  }
}

export default new Routes();
