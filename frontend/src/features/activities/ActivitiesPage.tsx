import React, { useEffect, useState } from 'react';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';
import CreateActivityModal from './CreateActivityModal';

const ActivitiesPage: React.FC = () => {
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (user?.organizationId) {
            loadActivities();
        }
    }, [user]);

    const loadActivities = async () => {
        try {
            const response = await api.get(`/activities?organizationId=${user!.organizationId}`);
            setActivities(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading activities...</div>;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'planned': return 'bg-gray-100 text-gray-800';
            case 'ongoing': return 'bg-blue-100 text-blue-800';
            case 'completed': return 'bg-green-100 text-green-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Activity Tracking / Program Kerja</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    + New Activity
                </button>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Activity Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PIC</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timeline</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {activities.map((activity) => (
                            <tr key={activity.id}>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900">{activity.name}</div>
                                    <div className="text-sm text-gray-500 truncate max-w-xs">{activity.description}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {activity.picUser?.fullName || 'Unassigned'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {activity.startDate ? new Date(activity.startDate).toLocaleDateString() : 'TBD'} -
                                    {activity.endDate ? new Date(activity.endDate).toLocaleDateString() : 'TBD'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(activity.status)}`}>
                                        {activity.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${activity.progress}%` }}></div>
                                    </div>
                                    <span className="text-xs text-gray-500 mt-1">{activity.progress}%</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {activities.length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                        No activities found. start tracking your programs!
                    </div>
                )}
            </div>

            {showCreateModal && (
                <CreateActivityModal
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={loadActivities}
                />
            )}
        </div>
    );
};

export default ActivitiesPage;
