import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  FileText,
  Settings,
  User,
  Bell,
  Search,
  Plus,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import { useAppSelector } from "@src/store/hooks";
import { ComponentCard } from "@shared/src/index";

interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  pendingTasks: number;
}

interface RecentActivity {
  id: number;
  type: 'project' | 'task' | 'update';
  title: string;
  description: string;
  time: string;
  status: 'completed' | 'pending' | 'in-progress';
}

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  const navigate = useNavigate();
  
  const navItems = [
    { id: 'home', icon: Home, label: 'Home', route: '/' },
    { id: 'projects', icon: FileText, label: 'Projects', route: '/projects' },
    { id: 'expenses', icon: DollarSign, label: 'Expenses', route: '/expenses' },
    { id: 'add', icon: Plus, label: 'Add', route: '/add' },
    { id: 'notifications', icon: Bell, label: 'Alerts', route: '/notifications' },
    { id: 'profile', icon: User, label: 'Profile', route: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50 md:hidden">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isAddButton = item.id === 'add';

          return (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                if (item.route) {
                  navigate(item.route);
                }
              }}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors ${
                isAddButton
                  ? 'bg-blue-600 text-white'
                  : isActive
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon className={`w-5 h-5 ${isAddButton ? 'w-6 h-6' : ''}`} />
              <span className={`text-xs mt-1 ${isAddButton ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const MobileLayout = ({ children, title }: { children: React.ReactNode; title: string }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">JD</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab="home" onTabChange={() => {}} />
    </div>
  );
};

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  trend 
}: { 
  title: string; 
  value: string; 
  icon: any; 
  color: string; 
  trend?: string; 
}) => (
  <div className={`${color} rounded-xl p-4 text-white`}>
    <div className="flex items-center justify-between mb-2">
      <Icon className="w-5 h-5 opacity-80" />
      {trend && (
        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
          {trend}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold">{value}</div>
    <div className="text-sm opacity-90">{title}</div>
  </div>
);

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    { icon: Plus, label: 'New Project', color: 'bg-blue-600' },
    { icon: FileText, label: 'View Reports', color: 'bg-green-600' },
    { icon: Calendar, label: 'Schedule', color: 'bg-purple-600' },
    { icon: Settings, label: 'Settings', color: 'bg-gray-600' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <button
            key={index}
            className={`${action.color} rounded-xl p-4 text-white flex flex-col items-center justify-center space-y-2 hover:opacity-90 transition-opacity`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default function ClientDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 12,
    activeProjects: 5,
    completedProjects: 7,
    pendingTasks: 8,
  });

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: 1,
      type: 'project',
      title: 'Website Redesign',
      description: 'Project completed successfully',
      time: '2 hours ago',
      status: 'completed',
    },
    {
      id: 2,
      type: 'task',
      title: 'Design Review',
      description: 'Meeting scheduled for tomorrow',
      time: '5 hours ago',
      status: 'pending',
    },
    {
      id: 3,
      type: 'update',
      title: 'Mobile App Update',
      description: 'Version 2.1 in progress',
      time: '1 day ago',
      status: 'in-progress',
    },
  ]);

  const user = useAppSelector((state) => state.auth.user);

  return (
    <MobileLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">
            Welcome back, {user?.full_name || 'Client'}!
          </h2>
          <p className="opacity-90">
            You have {stats.pendingTasks} pending tasks today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            title="Total Projects"
            value={stats.totalProjects.toString()}
            icon={FileText}
            color="bg-blue-600"
            trend="+12%"
          />
          <StatCard
            title="Active"
            value={stats.activeProjects.toString()}
            icon={TrendingUp}
            color="bg-green-600"
            trend="+2"
          />
          <StatCard
            title="Completed"
            value={stats.completedProjects.toString()}
            icon={CheckCircle}
            color="bg-purple-600"
          />
          <StatCard
            title="Pending"
            value={stats.pendingTasks.toString()}
            icon={Clock}
            color="bg-orange-600"
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <QuickActions />
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200">
                <div className="mt-1">
                  {activity.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {activity.status === 'pending' && <Clock className="w-4 h-4 text-yellow-500" />}
                  {activity.status === 'in-progress' && <AlertCircle className="w-4 h-4 text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm">{activity.title}</div>
                  <div className="text-gray-500 text-xs mt-1">{activity.description}</div>
                  <div className="text-gray-400 text-xs mt-2">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
