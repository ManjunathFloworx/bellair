import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Smartphone,
  FileText,
  UserCheck,
  Clock,
  Calendar,
  Settings,
  LogOut,
  ChevronDown,
  Zap,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavItem {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  roles: string[];
  subItems?: { to: string; label: string }[];
}

const navItems: NavItem[] = [
  // Admin routes
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin'] },
  { to: '/admin/departments', icon: Building2, label: 'Departments', roles: ['admin'] },
  { to: '/admin/employees', icon: Users, label: 'Employees', roles: ['admin'] },
  { to: '/admin/hardware', icon: Smartphone, label: 'Hardware', roles: ['admin'], subItems: [
    { to: '/admin/devices', label: 'Devices' },
    { to: '/admin/rfid-tags', label: 'RFID Tags' },
  ]},
  {
    to: '/admin/reports',
    icon: FileText,
    label: 'Reports',
    roles: ['admin'],
    subItems: [
      { to: '/admin/reports/attendance', label: 'Attendance Report' },
      { to: '/admin/reports/absent', label: 'Absent Report' },
      { to: '/admin/reports/overtime', label: 'Overtime Report' },
      { to: '/admin/reports/leave', label: 'Leave Report' },
    ]
  },
  { to: '/admin/company-profile', icon: Settings, label: 'Company Profile', roles: ['admin'] },

  // HR routes
  { to: '/hr', icon: LayoutDashboard, label: 'Dashboard', roles: ['hr'] },
  { to: '/hr/leave-requests', icon: UserCheck, label: 'Leave Requests', roles: ['hr'] },
  { to: '/hr/working-times', icon: Clock, label: 'Working Times', roles: ['hr'] },
  {
    to: '/hr/reports',
    icon: FileText,
    label: 'Reports',
    roles: ['hr'],
    subItems: [
      { to: '/hr/reports/attendance', label: 'Attendance Report' },
      { to: '/hr/reports/absent', label: 'Absent Report' },
      { to: '/hr/reports/leave', label: 'Leave Report' },
      { to: '/hr/reports/overtime', label: 'Overtime Report' },
    ]
  },

  // Employee routes
  { to: '/employee', icon: LayoutDashboard, label: 'Dashboard', roles: ['employee'] },
  { to: '/employee/working-times', icon: Clock, label: 'My Working Times', roles: ['employee'] },
  { to: '/employee/leave-requests', icon: Calendar, label: 'Leave Requests', roles: ['employee'] },
  {
    to: '/employee/reports',
    icon: FileText,
    label: 'Reports',
    roles: ['employee'],
    subItems: [
      { to: '/employee/reports/attendance', label: 'Attendance Report' },
      { to: '/employee/reports/absent', label: 'Absent Report' },
      { to: '/employee/reports/leave', label: 'Leave Report' },
      { to: '/employee/reports/overtime', label: 'Overtime Report' },
    ]
  },
];

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(user?.role || '')
  );

  const toggleMenu = (to: string) => {
    setExpandedMenus(prev =>
      prev.includes(to)
        ? prev.filter(item => item !== to)
        : [...prev, to]
    );
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-white min-h-screen fixed left-0 top-0 overflow-y-auto shadow-xl border-r border-slate-200/60 backdrop-blur-sm flex flex-col">
      <div className="p-6 border-b border-slate-200/60">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
            <span className="text-xl font-bold text-white">B</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">BELLAIR</h1>
            <p className="text-xs text-slate-500 font-medium">Attendance System</p>
          </div>
        </div>
      </div>

      <nav className="px-3 py-4 space-y-1 flex-1">
        {filteredNavItems.map((item) => (
          <div key={item.to}>
            {item.subItems ? (
              <>
                <button
                  onClick={() => toggleMenu(item.to)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-slate-700 hover:bg-slate-100 hover:text-slate-900`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${expandedMenus.includes(item.to) ? 'rotate-180' : ''}`} />
                </button>
                {expandedMenus.includes(item.to) && (
                  <div className="ml-4 mt-1 space-y-1 animate-fadeIn">
                    {item.subItems.map((subItem) => (
                      <NavLink
                        key={subItem.to}
                        to={subItem.to}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                            isActive
                              ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`
                        }
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span className="text-sm font-medium">{subItem.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.to}
                end={item.to === '/admin' || item.to === '/hr' || item.to === '/employee'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            )}
          </div>
        ))}

        {/* Floworx Branding Card */}
        <div className="mt-6 mx-3">
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 p-px shadow-lg">
            <div className="relative bg-white rounded-2xl p-4 backdrop-blur-xl">
              <div className="absolute inset-0 bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl"></div>
              <div className="relative space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-linear-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      Floworx
                    </h3>
                    <p className="text-[10px] text-slate-500 font-medium">Smart Solutions</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Transform your workflow with cutting-edge automation tools.
                  </p>

                  <a
                    href="https://floworx.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full px-3 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-xs font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200 group"
                  >
                    <span>Visit floworx.io</span>
                    <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Logout Button at bottom */}
      <div className="p-3 border-t border-slate-200/60">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-600 hover:bg-red-50 hover:text-red-700 group"
        >
          <LogOut className="w-5 h-5 transition-transform group-hover:scale-110" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};
