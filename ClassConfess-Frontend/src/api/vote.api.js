import axiosInstance from './axiosInstance';

export const castVote = async ({ confessionId, commentId, value, userId, params }) => {
  const res = await axiosInstance.post(`/vote/cast`, { confessionId, commentId, value, userId });
  return res.data;
};