import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { likeConfession } from '../../api/like.api';



export const useLikeConfession = () => {
    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: likeConfession,
        onMutate: (payload) => {
            console.log("mutation started")
            const previousData = queryClient.getQueryData(['getAllConfession',payload?.params]);
            console.log("previous data : ", previousData)

            // Optimistically update the cache
            queryClient.setQueryData(['getAllConfession',payload?.params], (oldData) => {
                console.log("oldData : ", oldData)
                let confessionData = oldData?.confessions || [];
                let currentConfession = confessionData?.find((conf) => conf._id === payload?.confessionId);
                if (currentConfession) {
                    let isLikeAvailable = currentConfession?.likes?.find((like) => like?.userId == payload?.userId && like?.confessionId == payload?.confessionId)
                    console.log("isLikeAvailable", isLikeAvailable)
                    if (isLikeAvailable) {
                        currentConfession.likes = currentConfession?.likes?.filter((like) => !(like?.userId == payload?.userId && like?.confessionId == payload?.confessionId))
                        console.log("currentConfession.likes", currentConfession?.likes)
                        currentConfession.likesCount = currentConfession?.likesCount - 1;
                    } else {

                        currentConfession?.likes?.push({ userId: payload?.userId, confessionId: payload?.confessionId })
                        currentConfession.likesCount = currentConfession?.likesCount + 1;
                    }
                }

                return {
                    ...oldData,
                    confessions: oldData.confessions.map((conf) =>
                        conf?._id === payload?.confessionId
                            ? currentConfession
                            : conf
                    ),
                };
            });

            // Return context with previous data so we can roll back if error
            return { previousData };

        },

        onSuccess: (data,payload) => {
 
                queryClient.setQueryData(['getAllConfession',payload?.params], (oldData) => {
                let confessionData = data?.confessions
                console.log("oldData : ", oldData)

                return {
                    ...oldData,
                    confessions: oldData.confessions.map((conf) =>
                        conf?._id === payload?.confessionId
                            ? confessionData
                            : conf
                    ),
                };
            });

            // Sync with server if needed
            // queryClient.invalidateQueries(['getAllConfession']);
        }
    });
};
