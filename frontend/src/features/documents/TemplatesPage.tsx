import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTemplates, createTemplate, deleteTemplate } from '../../services/templates.service';
import { useAuthStore } from '../../stores/useAuthStore';

const TemplatesPage: React.FC = () => {
    const [templates, setTemplates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (user?.organizationId) {
            loadTemplates();
        }
    }, [user]);

    const loadTemplates = async () => {
        try {
            const data = await getTemplates(user!.organizationId);
            setTemplates(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        const name = prompt('Template Name:');
        if (!name) return;
        try {
            await createTemplate({ name, organizationId: user!.organizationId });
            loadTemplates();
        } catch (err) {
            console.error(err);
            alert('Failed to create template');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            await deleteTemplate(id);
            loadTemplates();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div>Loading templates...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Document Templates</h1>
                <button onClick={handleCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Create Template
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                    <div key={template.id} className="bg-white p-6 rounded shadow border border-gray-200">
                        <h3 className="text-lg font-semibold mb-2">{template.name}</h3>
                        <div className="flex justify-between mt-4">
                            <Link to={`/templates/${template.id}`} className="text-blue-600 hover:underline">Edit</Link>
                            <button onClick={() => handleDelete(template.id)} className="text-red-600 hover:underline">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TemplatesPage;
