import axiosInstance from "./axiosInstance";

export const getAllConfessions =async  (params) => {
    let query = [];
    if (params?.category) query.push(`categoryId=${params.category}`);
    if (params?.sort) query.push(`sort=${params.sort}`);
    if (params?.search) query.push(`search=${encodeURIComponent(params.search)}`);
    const qs = query.length ? `?${query.join('&')}` : '';
    const response = await axiosInstance.get(`/confession/all${qs}`);
    return response.data;
}
export const addConfession =async  (payload) => {
    const response = await axiosInstance.post(`/confession/create`,payload);
    return response.data;
}

export const deleteConfession = async (id) => {
    const response = await axiosInstance.delete(`/confession/${id}`);
    return response.data;
}



