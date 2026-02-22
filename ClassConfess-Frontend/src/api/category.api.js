import axiosInstance from "./axiosInstance";

export const getAllCategory =async  () => {
    const response = await axiosInstance.get('/category/all');
    return response.data;
}

