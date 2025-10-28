import axios from '.././axios';

class Routes {

    async updateUserProfile(data) {
        const response = await axios.put(`/user/profile`, data);
        return response.data;
    }

    async updateUserPassword(data) {
        const response = await axios.put(`/user/password`, data);
        return response.data;
    }
    
    async updateUserInterests(data) {
        const response = await axios.put(`/user/interests`, data);
        return response.data;
    }
    
}

export default new Routes();
