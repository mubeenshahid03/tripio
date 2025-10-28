import axios from "./axios";

class Routes {

  async login(data) {
    const response = await axios.post(`/auth/login`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async signUp(data) {
    const response = await axios.post(`/auth/signup`, data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async getUserProfile(_id) {
    const response = await axios.get("/auth/Profile",  {
      params: { _id }
    });
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async forgotPassword(data) {
    const response = await axios.post("/auth/forgotPassword", data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async resetPassword(data) {
    const response = await axios.post(`/auth/resetPassword`, data);
    console.log(response);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }

  async verification_code(verification_code) {
    const response = await axios.post("/auth/verify", verification_code);
    if (response && response.response?.data) return response.response.data;
    return response.data;
  }
  
   async updateUser (data){
    const response = await axios.post("/auth/editUser", data);
    if (response && response.response?.data) return response.response.data;
    return response.data;
   }

}

export default new Routes();
