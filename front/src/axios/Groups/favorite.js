import axios from "../axios";

class Routes {
  async createFavorite(data) {
    const response = await axios.post("/favorite/", data);
    return response.data;
  }
}

export default new Routes();
