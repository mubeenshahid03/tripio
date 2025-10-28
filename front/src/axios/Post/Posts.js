import axios from "../axios";

class Routes {
  async createPost(data) {
    const response = await axios.post(`/posts/create`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async updatePost(postId, data) {
    const response = await axios.put(`/posts/update/${postId}`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async deletePost(postId) {
    const response = await axios.delete(`/posts/delete/${postId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getPost(postId) {
    const response = await axios.get(`/posts/get/${postId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getAllPosts(params) {
    const response = await axios.get(`/posts/getAll`, { params });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getAllPostsWithStats() {
    const response = await axios.get(`/posts/getAllWithStats`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
}

export default new Routes();
