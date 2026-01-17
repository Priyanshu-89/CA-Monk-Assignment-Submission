import axios from 'axios';
import { Blog, BlogFormData } from '../types/blog';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const blogApi = {
  // Get all blogs
  getAllBlogs: async (): Promise<Blog[]> => {
    const response = await api.get('/blogs');
    return response.data;
  },

  // Get blog by ID
  getBlogById: async (id: number): Promise<Blog> => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  },

  // Create new blog
  createBlog: async (blogData: BlogFormData): Promise<Blog> => {
    const response = await api.post('/blogs', {
      ...blogData,
      date: new Date().toISOString(),
    });
    return response.data;
  },
};