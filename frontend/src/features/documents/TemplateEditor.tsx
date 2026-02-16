import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTemplate, updateTemplate } from '../../services/templates.service';
import { getSignatureFlows, createSignatureFlow, deleteSignatureFlow } from '../../services/signature-flows.service';
import { getPositionsTree } from '../../services/positions.service'; // We need flat list actually, but tree is ok
import { useAuthStore } from '../../stores/useAuthStore';

// Helper to flatten tree for selection
const flattenPositions = (nodes: any[]): any[] => {
    let result: any[] = [];
    nodes.forEach(node => {
        result.push(node);
        if (node.children) {
            result = result.concat(flattenPositions(node.children));
        }
    });
    return result;
};

const TemplateEditor: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
    const [template, setTemplate] = useState<any>(null);
    const [flows, setFlows] = useState<any[]>([]);
    const [positions, setPositions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const [tmpl, flws, tree] = await Promise.all([
                getTemplate(id!),
                getSignatureFlows(id!),
                getPositionsTree(user!.organizationId)
            ]);
            setTemplate(tmpl);
            setFlows(flws);
            setPositions(flattenPositions(tree));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            await updateTemplate(id!, {
                bodyTemplate: template.bodyTemplate,
                headerTemplate: template.headerTemplate,
                footerTemplate: template.footerTemplate
            });
            alert('Saved!');
        } catch (err) {
            console.error(err);
            alert('Failed to save');
        }
    };



    const handleDeleteFlow = async (flowId: string) => {
        if (!confirm('Remove signer?')) return;
        await deleteSignatureFlow(flowId);
        loadData();
    };

    if (loading) return <div>Loading editor...</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Edit Template: {template.name}</h1>
                <button onClick={() => navigate('/templates')} className="text-gray-600">Back</button>
            </div>

            <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2">
                    <label className="block mb-2 font-semibold">Body Content (HTML/Text)</label>
                    <textarea
                        className="w-full h-96 p-4 border rounded font-mono"
                        value={template.bodyTemplate || ''}
                        onChange={(e) => setTemplate({ ...template, bodyTemplate: e.target.value })}
                    />
                    <button onClick={handleSave} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Save</button>
                </div>

                <div className="col-span-1 bg-white p-6 rounded shadow h-fit">
                    <h3 className="text-lg font-bold mb-4">Signature Flow</h3>
                    <ul>
                        {flows.map((flow, index) => (
                            <li key={flow.id} className="flex justify-between p-2 border-b">
                                <span>{index + 1}. {flow.position?.name || flow.positionId}</span>
                                <button onClick={() => handleDeleteFlow(flow.id)} className="text-red-500 text-sm">x</button>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4">
                        <label className="block text-sm font-semibold mb-1">Add Signer (Position ID)</label>
                        <select className='w-full border p-2 mb-2' id="posSelect">
                            <option value="">Select Position...</option>
                            {positions.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                        <button
                            onClick={() => {
                                const select = document.getElementById('posSelect') as HTMLSelectElement;
                                if (select.value) {
                                    createSignatureFlow({
                                        templateId: id,
                                        organizationId: user!.organizationId,
                                        positionId: select.value,
                                        stepOrder: flows.length + 1
                                    }).then(loadData);
                                }
                            }}
                            className="w-full bg-green-100 text-green-700 py-1 rounded">
                            + Add Signer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TemplateEditor;
