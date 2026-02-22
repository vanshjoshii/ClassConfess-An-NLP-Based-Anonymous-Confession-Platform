import axiosInstance from "./axiosInstance";

export const likeConfession =async  (payload) => {
    console.log("payload",payload)
    const response = await axiosInstance.post('/likes/create',payload);
    return response.data;
}



