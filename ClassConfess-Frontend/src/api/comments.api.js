import axiosInstance from "./axiosInstance";

export const addComment =async  (payload) => {
    const response = await axiosInstance.post('/comment/create',payload);
    return response.data;
}

export const getComments = async (confessionId) => {
    const response = await axiosInstance.get(`/comment/${confessionId}`);
    return response.data;
}

export const addReply = async (payload) => {
    const response = await axiosInstance.post(`/comment/reply`, payload);
    return response.data;
}
