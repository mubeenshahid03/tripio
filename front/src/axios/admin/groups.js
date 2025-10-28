import axios from "../axios";

class Routes {
  async createGroup(data) {
    const response = await axios.post(`/groups/create`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async updateGroup(groupId, data) {
    const response = await axios.put(`/groups/update/${groupId}`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async deleteGroup(groupId) {
    const response = await axios.delete(`/groups/delete/${groupId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getGroup(groupId) {
    const response = await axios.get(`/groups/get/${groupId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getAllGroups(params) {
    const response = await axios.get(`/groups/getAll`, { params });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getGroupsByUser(params = {}) {
    const response = await axios.get(`/groups/getByUser`, { params });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getAllGroupsWithStats() {
    const response = await axios.get(`/groups/getAll`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async joinGroup(groupId) {
    const response = await axios.post(`/groups/join/${groupId}`);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
}

export default new Routes();
