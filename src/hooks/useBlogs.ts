import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi } from '../lib/api';
import { BlogFormData } from '../types/blog';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogApi.getAllBlogs,
  });
};

export const useBlog = (id: number | null) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => (id ? blogApi.getBlogById(id) : Promise.reject(new Error('No ID provided'))),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blogApi.createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};