import axios from "../axios"

class Routes {
    async SendRequestToUser(receiverId) {
        const response = await axios.post("/personal-chats/send-request", { receiverId });
        if (response && response.response?.data) return response.response.data;
        return response.data;
    };

    async getAllPendingRequests() {
        const response = await axios.get("/personal-chats/pending-requests");
        if (response && response.response?.data) return response.response.data;
        return response.data;
    };

    async AcceptRequest(data) {
        const response = await axios.post("/personal-chats/accept-request", data);
        if (response && response.response?.data) return response.response.data;
        return response.data;
    };

    async RejectRequest(data) {
        const response = await axios.post("/personal-chats/reject-request", data);
        if (response && response.response?.data) return response.response.data;
        return response.data;
    };

    async GetPersonalChatRequests() {
        const response = await axios.get("/personal-chats/history");
        if (response && response.response?.data) return response.response.data;
        return response.data;
    };
}

export default new Routes();