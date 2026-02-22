import { useQuery } from '@tanstack/react-query';
import { getComments } from '../../api/comments.api';

export const useThreadedComments = (confessionId, enabled=true) => {
  return useQuery({
    queryKey: ['comments', confessionId],
    queryFn: () => getComments(confessionId),
    enabled: !!confessionId && enabled
  });
};