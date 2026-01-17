import React from 'react';
import { Button } from '@/components/ui/button';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between h-auto md:h-16 py-3 md:py-0">
            <div className="flex items-center gap-2 mb-2 md:mb-0">
              <div className="h-8 w-8 bg-blue-600 rounded-md" />
              <span className="text-xl font-bold text-gray-900">CA Monk Blog</span>
            </div>
            <div className="text-sm text-gray-600 text-center md:text-left">
              Stay updated with the latest trends in finance, accounting, and career growth
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">{children}</main>
      
      {/* Footer */}
      <footer className="mt-8 border-t bg-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 bg-blue-600 rounded-md" />
                <span className="text-lg font-bold text-gray-900">CA Monk</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Professional resources for Chartered Accountants
              </p>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} CA Monk Blog. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;