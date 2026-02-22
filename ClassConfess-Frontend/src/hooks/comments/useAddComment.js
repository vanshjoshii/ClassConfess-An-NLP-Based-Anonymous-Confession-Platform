import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addComment } from '../../api/comments.api';


export const useAddComment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addComment,
        onMutate: (payload) => {
            console.log("Adding comment started", payload);

            // Cancel any outgoing queries for this data so they don't overwrite our optimistic update
            queryClient.cancelQueries(['getAllConfession',payload?.params]);

            // Snapshot previous data
            const previousData = queryClient.getQueryData(['getAllConfession',payload?.params]);
            console.log("Previous data:", previousData);

            // Optimistically update the cache
            queryClient.setQueryData(['getAllConfession',payload?.params], (oldData) => {
                if (!oldData) return oldData;

                let confessionData = oldData?.confessions || [];
                let currentConfession = confessionData.find(
                    (conf) => conf._id === payload.confessionId
                );

                if (currentConfession) {
                    // Create a new comment object (you can adjust according to your schema)
                    const newComment = {
                        _id: Date.now().toString(), // temporary ID
                        userId: payload?.userId,
                        confessionId: payload?.confessionId,
                        comment: payload.comment,
                        createdAt: new Date().toISOString()
                    };

                    currentConfession.comments = [
                        ...(currentConfession.comments || []),
                        newComment
                    ];

                    currentConfession.commentsCount =
                        (currentConfession.commentCount || 0) + 1;
                }

                return {
                    ...oldData,
                    confessions: confessionData.map((conf) =>
                        conf._id === payload.confessionId ? currentConfession : conf
                    ),
                };
            });

            // Return snapshot for rollback
            return { previousData };
        },
        onSuccess: (data, payload) => {
            console.log("Comment added successfully", data);    
        
            queryClient.setQueryData(['getAllConfession',payload?.params], (oldData) => {
                let confessionData = data?.confessions || [];
                return {
                    ...oldData,
                    confessions: oldData.confessions.map((conf) =>
                        conf._id === payload?.confessionId ? confessionData : conf
                    ),
                };
            })
        },

        onError: (err, payload, context) => {
            console.error("Error adding comment:", err);
            // Rollback
            queryClient.setQueryData(['getAllConfession',payload?.params], context.previousData);
        },

        onSettled: () => {
            // Refetch to ensure data is in sync
            // queryClient.invalidateQueries(['getAllConfession']);
        },
    });
};
