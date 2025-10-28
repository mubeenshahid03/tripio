import axios from "../axios";

class Routes {
  async createComment(data) {
    const response = await axios.post("comments/create", data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async likeComment(data) {
    const response = await axios.post("comments/get-by-user", {
        comment_id: data.comment_id,
        post_id: data.post_id
    });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
  async getCommentsByPostId(post_id) {
    const response = await axios.get(`comments/get-by-post/${post_id}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
}

export default new Routes();
