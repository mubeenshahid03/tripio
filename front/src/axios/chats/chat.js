import axios from "../axios";
class Routes {
    async getJoinedRoomByUser(){
        const response = await axios.get("/chats/getJoinedRoomByUser");
        if (response && response.response?.data) return response.response.data;
        return response.data;
    }
}

export default new Routes();