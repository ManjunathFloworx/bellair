import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50/50 to-indigo-100/50">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-indigo-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="ml-64 relative">
        <Header />
        <main className="pt-24 px-8 pb-8 min-h-screen">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="px-8 py-4 text-center text-sm text-slate-500 border-t border-slate-200/60 bg-white/30 backdrop-blur-sm">
          <p>&copy; {new Date().getFullYear()} Bellair Attendance Management System. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};
