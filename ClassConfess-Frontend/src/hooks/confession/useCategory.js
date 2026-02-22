import { useQuery } from '@tanstack/react-query';
import { getAllCategory } from '../../api/category.api';


export const useCategory =  () => {
  return useQuery({
    queryKey: ['allCategories'],
    queryFn: getAllCategory, 
  });
};
