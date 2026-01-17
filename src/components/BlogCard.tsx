import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from './ui/badge';


import { CalendarDays, Clock } from 'lucide-react';
import { Blog } from '@/types/blog';
import { formatDate, getReadTime } from '../lib/utils';


interface BlogCardProps {
  blog: Blog;
  isSelected?: boolean;
  onSelect: (id: number) => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, isSelected, onSelect }) => {
  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      onClick={() => onSelect(blog.id)}
    >
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary" className="text-xs">
              {cat}
            </Badge>
          ))}
        </div>
        
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{blog.title}</h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{blog.description}</p>
        
        {blog.coverImage && (
          <div className="mb-3 overflow-hidden rounded-md">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-between items-center text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4" />
          <span>{formatDate(blog.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          <span>{getReadTime(blog.content)}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default BlogCard;