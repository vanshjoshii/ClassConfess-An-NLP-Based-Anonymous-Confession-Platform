import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addConfession } from '../../api/confession.api';


export const useAddConfession = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addConfession,
       
        onSuccess: (data, payload) => {
           
          console.log("Confession added successfully", data);  
        },
        
        onError: (err, payload, context) => {
            
        },
    });
};

