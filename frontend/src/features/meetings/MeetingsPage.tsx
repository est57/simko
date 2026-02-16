import React, { useEffect, useState } from 'react';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';
import CreateMeetingModal from './CreateMeetingModal';

const MeetingsPage: React.FC = () => {
    const [meetings, setMeetings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (user?.organizationId) {
            loadMeetings();
        }
    }, [user]);

    const loadMeetings = async () => {
        try {
            const response = await api.get(`/meetings?organizationId=${user!.organizationId}`);
            setMeetings(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading meetings...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Meeting Management</h1>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    + Schedule Meeting
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {meetings.map((meeting) => (
                    <div key={meeting.id} className="bg-white rounded-lg shadow p-6 border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
                                <p className="text-sm text-gray-500">{new Date(meeting.meetingDate).toLocaleString()}</p>
                            </div>
                            <span className={`px-2 py-1 text-xs rounded-full capitalize
                                ${meeting.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                                    meeting.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                {meeting.status}
                            </span>
                        </div>

                        <p className="text-gray-600 mb-4 line-clamp-2">{meeting.description || 'No description provided.'}</p>

                        <div className="flex items-center text-sm text-gray-500 mb-4">
                            <span className="mr-2">📍</span>
                            {meeting.location || 'Online / TBD'}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t">
                            <span className="text-xs text-gray-400">Created by {meeting.createdBy?.fullName}</span>
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View Details</button>
                        </div>
                    </div>
                ))}
            </div>

            {meetings.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded border border-dashed border-gray-300">
                    <p className="text-gray-500">No meetings scheduled yet.</p>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="mt-2 text-blue-600 hover:underline"
                    >
                        Schedule one now
                    </button>
                </div>
            )}

            {showCreateModal && (
                <CreateMeetingModal
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={loadMeetings}
                />
            )}
        </div>
    );
};

export default MeetingsPage;
