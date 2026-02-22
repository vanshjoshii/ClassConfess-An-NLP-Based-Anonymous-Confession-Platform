import { useMutation, useQueryClient } from '@tanstack/react-query';
import { castVote } from '../../api/vote.api';

export const useVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: castVote,
    onMutate: (payload) => {
      const key = ['getAllConfession', payload?.params];
      const previous = queryClient.getQueryData(key);

      queryClient.setQueryData(key, (old) => {
        if (!old) return old;
        return {
          ...old,
          confessions: old.confessions.map(conf => {
            if (conf._id !== payload.confessionId) return conf;
            const userId = payload.userId;
            let existingVote = conf.votes?.find(v => v.userId === userId);
            if (!conf.votes) conf.votes = [];
            if (existingVote) {
              if (existingVote.value === payload.value) {
                // remove vote
                conf.votes = conf.votes.filter(v => !(v.userId === userId));
              } else {
                existingVote.value = payload.value;
              }
            } else {
              conf.votes.push({ userId, value: payload.value });
            }
            // recompute score
            const up = conf.votes.filter(v => v.value === 1).length;
            const down = conf.votes.filter(v => v.value === -1).length;
            conf.upvotes = up;
            conf.downvotes = down;
            conf.score = up - down;
            return { ...conf };
          })
        };
      });
      return { previous };
    },
    onError: (_err, payload, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(['getAllConfession', payload?.params], ctx.previous);
      }
    },
    onSuccess: (data, payload) => {
      queryClient.setQueryData(['getAllConfession', payload?.params], (old) => {
        if (!old) return old;
        return {
          ...old,
            confessions: old.confessions.map(c => c._id === payload.confessionId ? data.confession : c)
        };
      });
    }
  });
};