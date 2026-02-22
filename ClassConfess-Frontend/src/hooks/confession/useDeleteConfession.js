import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { deleteConfession } from '../../api/confession.api';

export const useDeleteConfession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteConfession,
    onSuccess: (data, confessionId) => {
      toast.success(data.message || 'Confession deleted!');
      // Invalidate and refetch queries that contain user's confessions
      queryClient.invalidateQueries(['getAllConfession', { userId: JSON.parse(localStorage.getItem('user'))._id }]);
      // Also remove from the main feed if it's there
      queryClient.setQueryData(['getAllConfession'], (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          confessions: oldData.confessions.filter(c => c._id !== confessionId),
        };
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete confession.');
    },
  });
};
