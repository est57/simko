import React, { useState } from 'react';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';

interface CreateLetterModalProps {
    onClose: () => void;
    onSuccess: () => void;
}

const CreateLetterModal: React.FC<CreateLetterModalProps> = ({ onClose, onSuccess }) => {
    const user = useAuthStore((state) => state.user);
    const [formData, setFormData] = useState({
        type: 'incoming',
        letterNumber: '',
        subject: '',
        sender: '',
        recipient: '',
        letterDate: new Date().toISOString().split('T')[0],
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/letters', {
                ...formData,
                organizationId: user?.organizationId,
            });
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to create letter');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Record Correspondence</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Type</label>
                        <select
                            className="w-full border p-2 rounded"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="incoming">Incoming (Surat Masuk)</option>
                            <option value="outgoing">Outgoing (Surat Keluar)</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Letter Number</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded"
                            value={formData.letterNumber}
                            onChange={(e) => setFormData({ ...formData, letterNumber: e.target.value })}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Subject</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            required
                        />
                    </div>

                    {formData.type === 'incoming' ? (
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Sender (From)</label>
                            <input
                                type="text"
                                className="w-full border p-2 rounded"
                                value={formData.sender}
                                onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                                required
                            />
                        </div>
                    ) : (
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Recipient (To)</label>
                            <input
                                type="text"
                                className="w-full border p-2 rounded"
                                value={formData.recipient}
                                onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                                required
                            />
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Letter Date</label>
                        <input
                            type="date"
                            className="w-full border p-2 rounded"
                            value={formData.letterDate}
                            onChange={(e) => setFormData({ ...formData, letterDate: e.target.value })}
                            required
                        />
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
                            {loading ? 'Saving...' : 'Save Record'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateLetterModal;
