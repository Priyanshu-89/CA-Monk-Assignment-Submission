import React from 'react';
import BlogCard from './BlogCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';
import { Blog } from '@/types/blog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface BlogListProps {
  blogs: Blog[] | undefined;
  isLoading: boolean;
  error: Error | null;
  selectedBlogId: number | null;
  onBlogSelect: (id: number) => void;
  onShowForm: () => void;
}

const BlogList: React.FC<BlogListProps> = ({
  blogs,
  isLoading,
  error,
  selectedBlogId,
  onBlogSelect,
  onShowForm,
}) => {
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load blogs" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Latest Articles</h2>
        <Button onClick={onShowForm} className="gap-2">
          <Plus className="h-4 w-4" />
          New Blog
        </Button>
      </div>

      <div className="space-y-4">
        {blogs?.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            isSelected={selectedBlogId === blog.id}
            onSelect={onBlogSelect}
          />
        ))}
        
        {blogs?.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No blogs found. Create your first blog!
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogList;