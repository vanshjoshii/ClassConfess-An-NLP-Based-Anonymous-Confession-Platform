import { useQuery } from '@tanstack/react-query';
import { getAllConfessions } from '../../api/confession.api';


export const useConfession =  (params) => {
  return useQuery({
    queryKey: ['getAllConfession',params],
    queryFn: ()=>getAllConfessions(params), 
    keepPreviousData: true, 
  });
};
