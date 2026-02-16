import React, { useEffect, useState } from 'react';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';
import { Link, useNavigate } from 'react-router-dom';
import {
    FileText,
    Mail,
    Calendar,
    Activity,
    TrendingUp,
    Users,
    LogOut,
    Menu,
    X,
    Bell,
    Settings,
    UserCircle
} from 'lucide-react';

const DashboardPage: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    useEffect(() => {
        // Even if no org, we load stats (backend handles it)
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const response = await api.get('/dashboard/stats');
            setStats(response.data);
        } catch (err) {
            console.error('Failed to load dashboard stats', err);
            // Fallback for empty state if API fails completely
            setStats({
                documents: { total: 0, pending: 0, signed: 0 },
                letters: { total: 0, incoming: 0, outgoing: 0 },
                meetings: { total: 0, upcoming: 0 },
                activities: { total: 0, ongoing: 0 },
                recentActivities: [],
                upcomingMeetings: []
            });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/auth/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar (Mobile Overlay) */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 lg:transform-none ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <span className="text-2xl font-bold text-blue-600">SIMKO</span>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <nav className="p-4 space-y-1">
                    <NavItem to="/dashboard" icon={TrendingUp} label="Dashboard" active />
                    <NavItem to="/documents" icon={FileText} label="Documents" />
                    <NavItem to="/letters" icon={Mail} label="Correspondence" />
                    <NavItem to="/meetings" icon={Calendar} label="Meetings" />
                    <NavItem to="/activities" icon={Activity} label="Activities" />
                    <NavItem to="/users" icon={Users} label="Users" />
                    {/* Add more items like Organization, Templates later */}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm z-30">
                    <div className="flex items-center justify-between px-6 py-4">
                        <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700">
                            <Menu className="w-6 h-6" />
                        </button>

                        <div className="flex items-center ml-auto space-x-4">
                            <button className="text-gray-400 hover:text-gray-600 relative">
                                <Bell className="w-6 h-6" />
                                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full ring-2 ring-white bg-red-400"></span>
                            </button>
                            <div className="relative group">
                                <button className="flex items-center space-x-2 focus:outline-none">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
                                        <UserCircle className="w-6 h-6" />
                                    </div>
                                    <span className="hidden md:block font-medium text-sm text-gray-700">{user?.fullName}</span>
                                </button>
                                {/* Dropdown */}
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 hidden group-hover:block transition-all duration-200">
                                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                                    <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</Link>
                                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700">Logout</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Body */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                            <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening today.</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <StatCard
                                icon={FileText}
                                label="Documents Pending"
                                value={stats?.documents?.pending || 0}
                                color="blue"
                                link="/documents"
                            />
                            <StatCard
                                icon={Mail}
                                label="Incoming Letters"
                                value={stats?.letters?.incoming || 0}
                                color="emerald"
                                link="/letters"
                            />
                            <StatCard
                                icon={Calendar}
                                label="Upcoming Meetings"
                                value={stats?.meetings?.upcoming || 0}
                                color="purple"
                                link="/meetings"
                            />
                            <StatCard
                                icon={Activity}
                                label="Active Programs"
                                value={stats?.activities?.ongoing || 0}
                                color="orange"
                                link="/activities"
                            />
                        </div>

                        {/* Recent Activity and Lists */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
                                    <h3 className="font-semibold text-gray-800">Recent Programs</h3>
                                    <Link to="/activities" className="text-sm text-blue-600 hover:underline">View All</Link>
                                </div>
                                <div className="p-0">
                                    {(!stats?.recentActivities || stats.recentActivities.length === 0) ? (
                                        <EmptyState message="No recent activities found." />
                                    ) : (
                                        <ul className="divide-y divide-gray-50">
                                            {stats.recentActivities.map((activity: any) => (
                                                <li key={activity.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                                    <div className="flex justify-between items-center">
                                                        <div>
                                                            <p className="font-medium text-gray-900 text-sm">{activity.name}</p>
                                                            <p className="text-xs text-gray-500 mt-0.5">PIC: {activity.picUser?.fullName || 'Unassigned'}</p>
                                                        </div>
                                                        <StatusBadge status={activity.status} />
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
                                    <h3 className="font-semibold text-gray-800">Upcoming Schedule</h3>
                                    <Link to="/meetings" className="text-sm text-blue-600 hover:underline">View All</Link>
                                </div>
                                <div className="p-0">
                                    {(!stats?.upcomingMeetings || stats.upcomingMeetings.length === 0) ? (
                                        <EmptyState message="No upcoming meetings scheduled." />
                                    ) : (
                                        <ul className="divide-y divide-gray-50">
                                            {stats.upcomingMeetings.map((meeting: any) => (
                                                <li key={meeting.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center space-x-3">
                                                            <div className="flex-shrink-0 w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 font-bold text-xs">
                                                                {new Date(meeting.meetingDate).getDate()}
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-gray-900 text-sm">{meeting.title}</p>
                                                                <p className="text-xs text-gray-500 mt-0.5">{new Date(meeting.meetingDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">{meeting.location || 'Online'}</span>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

// Sub-components
const NavItem = ({ to, icon: Icon, label, active = false }: any) => (
    <Link to={to} className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
        <Icon className={`w-5 h-5 ${active ? 'text-blue-600' : 'text-gray-400'}`} />
        <span className="font-medium text-sm">{label}</span>
    </Link>
);

const StatCard = ({ icon: Icon, label, value, color, link }: any) => {
    const colorClasses: { [key: string]: string } = {
        blue: "bg-blue-50 text-blue-600 ring-blue-100",
        emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
        purple: "bg-purple-50 text-purple-600 ring-purple-100",
        orange: "bg-orange-50 text-orange-600 ring-orange-100",
    };

    return (
        <Link to={link} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between pointer-events-none">
                <div>
                    <p className="text-sm font-medium text-gray-500">{label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
                </div>
                <div className={`p-3 rounded-lg ${colorClasses[color]} bg-opacity-50`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-gray-400 group-hover:text-blue-600 transition-colors">
                <span>View Details</span>
                <TrendingUp className="w-3 h-3 ml-1" />
            </div>
        </Link>
    );
};

const StatusBadge = ({ status }: { status: string }) => {
    const styles = status === 'ongoing'
        ? 'bg-blue-100 text-blue-800'
        : 'bg-gray-100 text-gray-800';
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${styles}`}>
            {status}
        </span>
    );
};

const EmptyState = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="bg-gray-50 p-3 rounded-full mb-3">
            <FileText className="w-6 h-6 text-gray-400" />
        </div>
        <p className="text-gray-500 text-sm">{message}</p>
    </div>
);

export default DashboardPage;
