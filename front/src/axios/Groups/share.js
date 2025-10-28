import axios from "../axios";

class Routes {
  async createShare(data) {
    const response = await axios.post("/share/", data);
    return response.data;
  }
}

export default new Routes();
