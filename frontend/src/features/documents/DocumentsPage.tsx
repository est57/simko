import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/auth.service'; // Use auth.service for now or create documents.service
import { useAuthStore } from '../../stores/useAuthStore';

// We should move this to services/documents.service.ts later
const getDocuments = async (organizationId: string) => {
    const response = await api.get(`/documents?organizationId=${organizationId}`);
    return response.data;
};

const DocumentsPage: React.FC = () => {
    const [documents, setDocuments] = useState<any[]>([]);
    const [templates, setTemplates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        if (user?.organizationId) {
            loadData();
        }
    }, [user]);

    const loadData = async () => {
        try {
            const [docs, tmpls] = await Promise.all([
                getDocuments(user!.organizationId),
                api.get(`/document-templates?organizationId=${user!.organizationId}`).then(res => res.data)
            ]);
            setDocuments(docs);
            setTemplates(tmpls);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // const handleCreate = async () => {
    //     // Simple prompt for now, replacing with modal later
    //     const templateId = prompt('Enter Template ID locally (or select from list in UI):');
    //     // Better: Show a modal with template list
    //     // For now, let's just make a simple UI in the render to pick template
    // };

    const createFromTemplate = async (templateId: string) => {
        try {
            await api.post(`/documents/template/${templateId}`, {
                organizationId: user!.organizationId
            });
            loadData();
        } catch (err) {
            console.error(err);
            alert('Failed to create document');
        }
    };

    if (loading) return <div>Loading documents...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Documents</h1>

            </div>

            <div className="mb-8 p-4 bg-gray-50 rounded">
                <h3 className="font-semibold mb-2">Start New Document</h3>
                <div className="flex gap-2 flex-wrap">
                    {templates.map(t => (
                        <button
                            key={t.id}
                            onClick={() => createFromTemplate(t.id)}
                            className="bg-white border hover:bg-gray-100 px-3 py-1 rounded shadow-sm text-sm"
                        >
                            + {t.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Number</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created By</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {documents.map((doc) => (
                            <tr key={doc.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{doc.documentNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{doc.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                        ${doc.status === 'signed' ? 'bg-green-100 text-green-800' :
                                            doc.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'}`}>
                                        {doc.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{doc.createdBy?.fullName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(doc.createdAt).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <Link to={`/documents/${doc.id}`} className="text-indigo-600 hover:text-indigo-900">View</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DocumentsPage;
