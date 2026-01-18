import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui';
import { Clock, Calendar, TrendingUp, FileText, UserCheck, Briefcase } from 'lucide-react';
import { mockAttendanceRecords, mockAbsentRequests, mockLeaveBalance, mockOvertimeRecords } from '../../data/mockData';
import { format } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';

export const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const employeeId = user?.id || '1';

  const myAttendance = mockAttendanceRecords.filter(r => r.employeeId === employeeId);
  const myRequests = mockAbsentRequests.filter(r => r.employeeId === employeeId);
  const myLeaveBalance = mockLeaveBalance[employeeId];
  const myOvertime = mockOvertimeRecords.filter(r => r.employeeId === employeeId);

  const thisMonthHours = myAttendance.reduce((sum, r) => sum + (r.workingHours || 0), 0);
  const totalOvertimeHours = myOvertime.reduce((sum, r) => sum + r.overtimeHours, 0);
  const todayAttendance = myAttendance.find(r => format(new Date(r.date), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd'));
  const presentDays = myAttendance.filter(r => r.status === 'present').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
          <div className="relative">
            <h2 className="text-2xl font-bold mb-1">Welcome back, {user?.name || 'Employee'}!</h2>
            <p className="text-blue-100 text-sm mb-6">Here's your attendance overview for today</p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{presentDays}</p>
                  <p className="text-xs text-blue-100">Days Present</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{thisMonthHours.toFixed(0)}</p>
                  <p className="text-xs text-blue-100">Hours This Month</p>
                </div>
              </div>
              {todayAttendance && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{todayAttendance.workingHours || 0}h</p>
                    <p className="text-xs text-blue-100">Today's Hours</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Working Hours</p>
                <p className="text-3xl font-bold text-slate-900">{thisMonthHours.toFixed(0)}</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">This month</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Leave Requests</p>
                <p className="text-3xl font-bold text-slate-900">{myRequests.length}</p>
                <p className="text-xs text-purple-600 font-medium mt-0.5">Total requests</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Overtime</p>
                <p className="text-3xl font-bold text-slate-900">{totalOvertimeHours}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Hours this month</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Leave Balance</p>
                <p className="text-3xl font-bold text-slate-900">{myLeaveBalance?.paidLeaves.remaining || 0}</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Paid leaves left</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Attendance Card */}
          <Card className="overflow-hidden border border-slate-200/60">
            <div className="bg-linear-to-r from-blue-50 to-indigo-50 p-6 border-b border-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Recent Attendance</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Your last 5 attendance records</p>
                </div>
                <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {myAttendance.slice(0, 5).map((record) => (
                  <div
                    key={record.id}
                    className="group relative overflow-hidden bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all duration-300"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex flex-col items-center justify-center shadow-md">
                          <p className="text-xl font-bold text-white leading-none">
                            {format(new Date(record.date), 'dd')}
                          </p>
                          <p className="text-[10px] text-blue-100 uppercase font-semibold">
                            {format(new Date(record.date), 'MMM')}
                          </p>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-base">
                            {format(new Date(record.date), 'EEEE')}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <div className="flex items-center gap-1.5 bg-green-50 px-2.5 py-1 rounded-lg">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                              <span className="text-xs font-semibold text-green-700">
                                {record.swipeIn ? format(new Date(record.swipeIn), 'hh:mm a') : 'No swipe'}
                              </span>
                            </div>
                            <span className="text-slate-400">•</span>
                            <div className="flex items-center gap-1.5 bg-red-50 px-2.5 py-1 rounded-lg">
                              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                              <span className="text-xs font-semibold text-red-700">
                                {record.swipeOut ? format(new Date(record.swipeOut), 'hh:mm a') : 'In progress'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-center bg-slate-50 rounded-xl px-4 py-3 min-w-20">
                        <p className="text-2xl font-bold text-slate-900 leading-none">
                          {record.workingHours || '-'}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-1">hours</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Leave Balance Card */}
          <Card className="overflow-hidden border border-slate-200/60">
            <div className="bg-linear-to-r from-purple-50 to-violet-50 p-6 border-b border-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Leave Balance</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Your available leave days</p>
                </div>
                <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {/* Paid Leaves */}
                <div className="group relative overflow-hidden bg-white border-2 border-green-200 rounded-2xl p-5 hover:shadow-lg hover:border-green-300 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-green-400/10 to-emerald-400/5 rounded-full blur-2xl"></div>
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                        <Briefcase className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Paid Leaves</p>
                        <p className="text-3xl font-bold text-slate-900 mt-0.5">
                          {myLeaveBalance?.paidLeaves.remaining || 0}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">days remaining</p>
                      </div>
                    </div>
                    <div className="text-center bg-green-50 rounded-xl px-4 py-3 border border-green-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Used:</span>
                          <span className="font-bold text-green-700">{myLeaveBalance?.paidLeaves.used || 0}</span>
                        </div>
                        <div className="h-px bg-green-200"></div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Total:</span>
                          <span className="font-bold text-slate-900">{myLeaveBalance?.paidLeaves.total || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sick Leaves */}
                <div className="group relative overflow-hidden bg-white border-2 border-red-200 rounded-2xl p-5 hover:shadow-lg hover:border-red-300 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-red-400/10 to-rose-400/5 rounded-full blur-2xl"></div>
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-linear-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Sick Leaves</p>
                        <p className="text-3xl font-bold text-slate-900 mt-0.5">
                          {myLeaveBalance?.sickLeaves.remaining || 0}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">days remaining</p>
                      </div>
                    </div>
                    <div className="text-center bg-red-50 rounded-xl px-4 py-3 border border-red-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Used:</span>
                          <span className="font-bold text-red-700">{myLeaveBalance?.sickLeaves.used || 0}</span>
                        </div>
                        <div className="h-px bg-red-200"></div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Total:</span>
                          <span className="font-bold text-slate-900">{myLeaveBalance?.sickLeaves.total || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Casual Leaves */}
                <div className="group relative overflow-hidden bg-white border-2 border-blue-200 rounded-2xl p-5 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-400/10 to-indigo-400/5 rounded-full blur-2xl"></div>
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Calendar className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Casual Leaves</p>
                        <p className="text-3xl font-bold text-slate-900 mt-0.5">
                          {myLeaveBalance?.casualLeaves.remaining || 0}
                        </p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">days remaining</p>
                      </div>
                    </div>
                    <div className="text-center bg-blue-50 rounded-xl px-4 py-3 border border-blue-200">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Used:</span>
                          <span className="font-bold text-blue-700">{myLeaveBalance?.casualLeaves.used || 0}</span>
                        </div>
                        <div className="h-px bg-blue-200"></div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-600">Total:</span>
                          <span className="font-bold text-slate-900">{myLeaveBalance?.casualLeaves.total || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};
