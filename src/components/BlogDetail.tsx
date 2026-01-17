import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Clock, Share2 } from 'lucide-react';
import { Blog } from '@/types/blog';
import { formatDate, getReadTime } from '@/lib/utils';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';

interface BlogDetailProps {
  blog: Blog | null;
  isLoading: boolean;
  error: Error | null;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ blog, isLoading, error }) => {
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load blog" />;
  if (!blog) return <div className="text-center text-gray-500 p-8">Select a blog to read</div>;

  return (
    <Card className="h-full overflow-hidden">
      {blog.coverImage && (
        <div className="h-64 md:h-80 overflow-hidden">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="default" className="bg-blue-100 text-blue-800 hover:bg-blue-200">
              {cat}
            </Badge>
          ))}
        </div>
        
        <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
        
        <div className="flex items-center gap-4 text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" />
            <span>{formatDate(blog.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span>{getReadTime(blog.content)} read</span>
          </div>
          <button className="flex items-center gap-2 hover:text-blue-600 transition-colors">
            <Share2 className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">{blog.description}</p>
        
        <div className="prose max-w-none">
          <p className="text-gray-800 whitespace-pre-line leading-relaxed">{blog.content}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogDetail;