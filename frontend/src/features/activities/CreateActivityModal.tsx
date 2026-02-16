import React, { useState, useEffect } from 'react';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';

interface CreateActivityModalProps {
    onClose: () => void;
    onSuccess: () => void;
}

const CreateActivityModal: React.FC<CreateActivityModalProps> = ({ onClose, onSuccess }) => {
    const user = useAuthStore((state) => state.user);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        picUserId: '',
        startDate: '',
        endDate: '',
        status: 'planned',
    });
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Fetch organization users for PIC selection
        const fetchUsers = async () => {
            if (user?.organizationId) {
                try {
                    const response = await api.get(`/users?organizationId=${user.organizationId}`);
                    setUsers(response.data);
                } catch (err) {
                    console.error('Failed to fetch users', err);
                }
            }
        };
        fetchUsers();
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/activities', {
                ...formData,
                organizationId: user?.organizationId,
            });
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to create activity');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg">
                <h2 className="text-xl font-bold mb-4">Create New Activity</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Activity Name</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                            className="w-full border p-2 rounded"
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">PIC (Person In Charge)</label>
                        <select
                            className="w-full border p-2 rounded"
                            value={formData.picUserId}
                            onChange={(e) => setFormData({ ...formData, picUserId: e.target.value })}
                        >
                            <option value="">Select User</option>
                            {users.map(u => (
                                <option key={u.id} value={u.id}>{u.fullName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Start Date</label>
                            <input
                                type="date"
                                className="w-full border p-2 rounded"
                                value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">End Date</label>
                            <input
                                type="date"
                                className="w-full border p-2 rounded"
                                value={formData.endDate}
                                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Status</label>
                        <select
                            className="w-full border p-2 rounded"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="planned">Planned</option>
                            <option value="ongoing">Ongoing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-2 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Create Activity'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateActivityModal;
