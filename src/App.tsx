import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../src/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../src/components/ui/tabs';
import Layout from './components/Layout';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import BlogForm from './components/BlogForm';
import { useBlogs, useBlog, useCreateBlog } from './hooks/useBlogs';
import { BlogFormData } from './types/blog';
import { Button } from './components/ui/button';
import { Plus } from 'lucide-react';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Fetch all blogs
  const { data: blogs, isLoading: blogsLoading, error: blogsError } = useBlogs();
  
  // Fetch selected blog
  const { data: selectedBlog, isLoading: blogLoading, error: blogError } = useBlog(selectedBlogId);
  
  // Create blog mutation
  const createBlogMutation = useCreateBlog();

  const handleBlogSelect = (id: number) => {
    setSelectedBlogId(id);
  };

  const handleCreateBlog = async (formData: BlogFormData) => {
    await createBlogMutation.mutateAsync(formData);
    setIsFormOpen(false);
    
    // Select the latest blog
    if (blogs && blogs.length > 0) {
      setSelectedBlogId(blogs[0].id);
    }
  };

  return (
    <Layout>
      <div className="lg:hidden mb-6">
        <Tabs defaultValue="list">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">Blogs</TabsTrigger>
            <TabsTrigger value="detail" disabled={!selectedBlogId}>
              Details
            </TabsTrigger>
          </TabsList>
          <TabsContent value="list" className="mt-4">
            <BlogList
              blogs={blogs}
              isLoading={blogsLoading}
              error={blogsError}
              selectedBlogId={selectedBlogId}
              onBlogSelect={handleBlogSelect}
              onShowForm={() => setIsFormOpen(true)}
            />
          </TabsContent>
          <TabsContent value="detail" className="mt-4">
            <BlogDetail
              blog={selectedBlog || null}
              isLoading={blogLoading}
              error={blogError}
            />
          </TabsContent>
        </Tabs>
      </div>

      <div className="hidden lg:flex gap-6">
        {/* Left Panel - Blog List */}
        <div className="w-1/3">
          <BlogList
            blogs={blogs}
            isLoading={blogsLoading}
            error={blogsError}
            selectedBlogId={selectedBlogId}
            onBlogSelect={handleBlogSelect}
            onShowForm={() => setIsFormOpen(true)}
          />
        </div>

        {/* Right Panel - Blog Detail */}
        <div className="w-2/3">
          <BlogDetail
            blog={selectedBlog || null}
            isLoading={blogLoading}
            error={blogError}
          />
        </div>
      </div>

      {/* Mobile Create Button */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <Button
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg"
          onClick={() => setIsFormOpen(true)}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* Create Blog Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Blog Post</DialogTitle>
          </DialogHeader>
          <BlogForm
            onSubmit={handleCreateBlog}
            isSubmitting={createBlogMutation.isPending}
          />
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

export default App;