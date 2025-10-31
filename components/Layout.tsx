
import React from 'react';
import BottomNav from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-on-surface">
      <main className="flex-grow pb-20">
        <div className="max-w-4xl mx-auto p-4 sm:p-6">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;
