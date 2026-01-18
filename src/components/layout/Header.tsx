import React, { useMemo } from 'react';
import { Bell, Search, Calendar, ChevronRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';

export const Header: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Company Admin';
      case 'hr':
        return 'HR Manager';
      case 'employee':
        return 'Employee';
      default:
        return role;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'from-purple-500 to-indigo-600';
      case 'hr':
        return 'from-emerald-500 to-teal-600';
      case 'employee':
        return 'from-blue-500 to-cyan-600';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  const getPageInfo = useMemo(() => {
    const path = location.pathname;

    // Admin routes
    if (path === '/admin') return { title: 'Dashboard', breadcrumb: ['Admin', 'Dashboard'] };
    if (path === '/admin/departments') return { title: 'Departments', breadcrumb: ['Admin', 'Departments'] };
    if (path === '/admin/employees') return { title: 'Employees', breadcrumb: ['Admin', 'Employees'] };
    if (path === '/admin/devices') return { title: 'Hardware Devices', breadcrumb: ['Admin', 'Hardware', 'Devices'] };
    if (path === '/admin/rfid-tags') return { title: 'RFID Tags', breadcrumb: ['Admin', 'Hardware', 'RFID Tags'] };
    if (path === '/admin/company-profile') return { title: 'Company Profile', breadcrumb: ['Admin', 'Settings', 'Company Profile'] };
    if (path === '/admin/reports/attendance') return { title: 'Attendance Report', breadcrumb: ['Admin', 'Reports', 'Attendance'] };
    if (path === '/admin/reports/absent') return { title: 'Absent Report', breadcrumb: ['Admin', 'Reports', 'Absent'] };
    if (path === '/admin/reports/overtime') return { title: 'Overtime Report', breadcrumb: ['Admin', 'Reports', 'Overtime'] };
    if (path === '/admin/reports/leave') return { title: 'Leave Report', breadcrumb: ['Admin', 'Reports', 'Leave'] };

    // HR routes
    if (path === '/hr') return { title: 'Dashboard', breadcrumb: ['HR', 'Dashboard'] };
    if (path === '/hr/leave-requests') return { title: 'Leave Requests', breadcrumb: ['HR', 'Leave Requests'] };
    if (path === '/hr/working-times') return { title: 'Working Times', breadcrumb: ['HR', 'Working Times'] };
    if (path === '/hr/reports/attendance') return { title: 'Attendance Report', breadcrumb: ['HR', 'Reports', 'Attendance'] };
    if (path === '/hr/reports/absent') return { title: 'Absent Report', breadcrumb: ['HR', 'Reports', 'Absent'] };
    if (path === '/hr/reports/leave') return { title: 'Leave Report', breadcrumb: ['HR', 'Reports', 'Leave'] };
    if (path === '/hr/reports/overtime') return { title: 'Overtime Report', breadcrumb: ['HR', 'Reports', 'Overtime'] };

    // Employee routes
    if (path === '/employee') return { title: 'Dashboard', breadcrumb: ['Employee', 'Dashboard'] };
    if (path === '/employee/working-times') return { title: 'My Working Times', breadcrumb: ['Employee', 'Working Times'] };
    if (path === '/employee/leave-requests') return { title: 'Leave Requests', breadcrumb: ['Employee', 'Leave Requests'] };
    if (path === '/employee/reports/attendance') return { title: 'Attendance Report', breadcrumb: ['Employee', 'Reports', 'Attendance'] };
    if (path === '/employee/reports/absent') return { title: 'Absent Report', breadcrumb: ['Employee', 'Reports', 'Absent'] };
    if (path === '/employee/reports/leave') return { title: 'Leave Report', breadcrumb: ['Employee', 'Reports', 'Leave'] };
    if (path === '/employee/reports/overtime') return { title: 'Overtime Report', breadcrumb: ['Employee', 'Reports', 'Overtime'] };

    return { title: 'Dashboard', breadcrumb: ['Dashboard'] };
  }, [location.pathname]);

  return (
    <header className="bg-white/70 backdrop-blur-xl border-b border-slate-200/60 px-8 py-4 fixed top-0 right-0 left-64 z-10 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Left side - Page title and breadcrumb */}
        <div className="space-y-1">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            {getPageInfo.breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-3 h-3" />}
                <span className={index === getPageInfo.breadcrumb.length - 1 ? 'text-slate-700 font-medium' : ''}>
                  {item}
                </span>
              </React.Fragment>
            ))}
          </div>
          {/* Page title */}
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {getPageInfo.title}
          </h1>
        </div>

        {/* Right side - Search, date, notifications, profile */}
        <div className="flex items-center gap-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-64 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-200 placeholder:text-slate-400"
            />
          </div>

          {/* Date display */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-600">
              {format(new Date(), 'EEE, MMM d, yyyy')}
            </span>
          </div>

          {/* Notification bell */}
          <button className="relative p-2.5 text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-all duration-200">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>

          {/* Divider */}
          <div className="h-10 w-px bg-slate-200"></div>

          {/* User profile */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-linear-to-br ${getRoleBadgeColor(user?.role || '')} rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20`}>
              <span className="text-white font-bold text-sm">
                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
              </span>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-900 text-sm">{user?.name}</p>
              <p className="text-xs text-slate-500">{getRoleLabel(user?.role || '')}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
