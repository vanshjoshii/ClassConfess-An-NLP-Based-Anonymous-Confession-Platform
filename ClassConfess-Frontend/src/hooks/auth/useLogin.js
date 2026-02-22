import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { loginUser } from '../../api/auth.api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';



export const useLogin = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();


    return useMutation({
        mutationFn: loginUser,
       
        onSuccess: (data, payload) => {
           
          console.log("Login successful", data);
          localStorage.setItem('token', data?.token);
          localStorage.setItem('user', JSON.stringify(data?.user));
          // Redirect to home or perform other actions
       
                toast.success("Login successful! 🎉", {
                  position: "top-right",
                });   
          navigate('/home');
        
        },
        
        onError: (err, payload, context) => {
            
        },
    });
};

