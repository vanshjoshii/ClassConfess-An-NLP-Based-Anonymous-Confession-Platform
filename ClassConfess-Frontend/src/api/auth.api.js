import axiosInstance from "./axiosInstance";

//api login & signup

export const loginUser = async (payload) => {
    const response = await axiosInstance.post('/user/login', payload,{skipAuth: true});
    return response.data;
}

export const signupUser = async (userData) => {
  try {
    const response = await axiosInstance.post("/user/create", userData);
    return response.data;
  } catch (error) {
    console.error("Signup API Error:", error);
    throw error.response?.data || { message: "Signup failed" };
  }
};