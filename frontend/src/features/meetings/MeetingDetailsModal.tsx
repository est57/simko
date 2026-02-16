import React, { useState, useEffect } from 'react';
import api from '../../services/auth.service';

interface MeetingDetailsModalProps {
    meetingId: string;
    onClose: () => void;
    onSuccess: () => void;
}

const MeetingDetailsModal: React.FC<MeetingDetailsModalProps> = ({ meetingId, onClose, onSuccess }) => {
    const [meeting, setMeeting] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [minutes, setMinutes] = useState('');
    const [status, setStatus] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadMeeting();
    }, [meetingId]);

    const loadMeeting = async () => {
        try {
            const response = await api.get(`/meetings/${meetingId}`);
            setMeeting(response.data);
            setMinutes(response.data.minutes || '');
            setStatus(response.data.status);
        } catch (err) {
            console.error(err);
            alert('Failed to load meeting details');
            onClose();
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.patch(`/meetings/${meetingId}`, {
                minutes,
                status,
            });
            onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            alert('Failed to update meeting');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold">{meeting.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                        <p className="text-sm text-gray-500">Date & Time</p>
                        <p className="font-medium">{new Date(meeting.meetingDate).toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium">{meeting.location || 'Online'}</p>
                    </div>
                </div>

                <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-1">Description</p>
                    <p className="bg-gray-50 p-3 rounded text-gray-700">{meeting.description || 'No description.'}</p>
                </div>

                <hr className="my-6" />

                <div className="mb-6">
                    <label className="block text-lg font-semibold mb-2">Meeting Minutes</label>
                    <textarea
                        className="w-full border p-4 rounded h-40 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Record meeting minutes, decisions, and action items here..."
                        value={minutes}
                        onChange={(e) => setMinutes(e.target.value)}
                    />
                </div>

                <div className="mb-8">
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select
                        className="border p-2 rounded w-full md:w-1/3"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="scheduled">Scheduled</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 border rounded text-gray-600 hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save Details'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MeetingDetailsModal;
