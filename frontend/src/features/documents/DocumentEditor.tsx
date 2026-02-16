import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../services/auth.service';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/auth.service';
import { useAuthStore } from '../../stores/useAuthStore';
import SignaturePad from './SignaturePad';

const DocumentEditor: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const [document, setDocument] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showSignaturePad, setShowSignaturePad] = useState(false);

    useEffect(() => {
        loadDocument();
    }, [id]);

    const loadDocument = async () => {
        try {
            const response = await api.get(`/documents/${id}`);
            setDocument(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSign = async (dataUrl: string) => {
        try {
            await api.post(`/signatures/sign/${id}`, { signatureData: dataUrl });
            setShowSignaturePad(false);
            loadDocument();
        } catch (err) {
            console.error(err);
            alert('Failed to sign document');
        }
    };

    if (loading) return <div>Loading document...</div>;
    if (!document) return <div>Document not found</div>;

    // Check if current user needs to sign
    const myPendingSignature = document.signatures?.find(
        (s: any) => s.signerId === user?.id && s.status === 'pending'
    );

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">{document.title}</h1>
                    <p className="text-gray-500">{document.documentNumber}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => navigate('/documents')} className="px-4 py-2 border rounded text-gray-600">Back</button>
                    {myPendingSignature && (
                        <button
                            onClick={() => setShowSignaturePad(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
                        >
                            Sign Document
                        </button>
                    )}
                </div>
            </div>

            {/* Status Bar */}
            <div className={`mb-6 p-4 rounded-lg flex items-center justify-between
                ${document.status === 'signed' ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}
            `}>
                <span className="font-semibold capitalize">Status: {document.status}</span>
                <div className="flex gap-2">
                    <button
                        onClick={() => window.open(`${API_BASE_URL}/documents/${id}/pdf`, '_blank')}
                        className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                    >
                        Download PDF
                    </button>
                    {/* Action buttons (Sign, Reject) will go here */}
                </div>
            </div>

            {/* Document Content (A4 preview simulation) */}
            <div className="bg-white shadow-lg p-12 min-h-[800px] border border-gray-200">
                <div dangerouslySetInnerHTML={{ __html: document.content }} className="prose max-w-none" />
            </div>

            {/* Signatures Section */}
            <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Signatures</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {document.signatures?.map((sig: any) => (
                        <div key={sig.id} className="p-4 bg-gray-50 border rounded flex items-center justify-between">
                            <div>
                                <p className="font-semibold">{sig.signer?.fullName || 'Unknown Signer'}</p>
                                <p className="text-xs text-gray-500">{sig.signatureFlow?.position?.name || 'Position'}</p>
                                <p className={`text-xs mt-1 capitalize ${sig.status === 'signed' ? 'text-green-600' : 'text-yellow-600'
                                    }`}>{sig.status}</p>
                                {sig.signedAt && <p className="text-xs text-gray-400">{new Date(sig.signedAt).toLocaleString()}</p>}
                            </div>
                            {sig.signatureImage && (
                                <img src={sig.signatureImage} alt="Signature" className="h-12 border bg-white" />
                            )}
                        </div>
                    ))}
                    {(!document.signatures || document.signatures.length === 0) && (
                        <div className="text-gray-500">No signatures required.</div>
                    )}
                </div>
            </div>

            {showSignaturePad && (
                <SignaturePad
                    onSave={handleSign}
                    onCancel={() => setShowSignaturePad(false)}
                />
            )}

        </div>
    );
};

export default DocumentEditor;
