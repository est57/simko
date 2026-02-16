import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getOrganization } from '../../services/organization.service';
import { getPositionsTree, createPosition, assignUserToPosition } from '../../services/positions.service';

const OrgStructure: React.FC<{ orgId: string }> = ({ orgId }) => {
    const [tree, setTree] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTree();
    }, [orgId]);

    const loadTree = async () => {
        try {
            const data = await getPositionsTree(orgId);
            setTree(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const traverse = (nodes: any[]) => {
        return (
            <ul className="pl-4 border-l border-gray-300 ml-2">
                {nodes.map((node) => (
                    <li key={node.id} className="mb-2">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold">{node.name}</span>
                            <span className="text-sm text-gray-500">({node.level})</span>
                            <button
                                onClick={() => handleAddChild(node.id)}
                                className="text-xs bg-green-100 text-green-700 px-2 rounded"
                            >
                                + Child
                            </button>
                            <button
                                onClick={() => handleAssignUser(node.id)}
                                className="text-xs bg-purple-100 text-purple-700 px-2 rounded"
                            >
                                Assign
                            </button>
                        </div>
                        {node.children && node.children.length > 0 && traverse(node.children)}
                    </li>
                ))}
            </ul>
        );
    };

    const handleAddRoot = async () => {
        const name = prompt('Root Position Name:');
        if (!name) return;
        await createPosition({ name, organizationId: orgId, level: 1 });
        loadTree();
    };

    const handleAddChild = async (parentId: string) => {
        const name = prompt('Child Position Name:');
        if (!name) return;
        await createPosition({ name, organizationId: orgId, parentId, level: 2 });
        loadTree();
    };

    const handleAssignUser = async (positionId: string) => {
        const userId = prompt('User ID to assign:');
        if (!userId) return;
        try {
            await assignUserToPosition({ userId, positionId, organizationId: orgId, startDate: new Date().toISOString() });
            alert('User assigned successfully');
        } catch (err) {
            console.error(err);
            alert('Failed to assign user');
        }
    };


    if (loading) return <div>Loading structure...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Structure</h3>
                <button onClick={handleAddRoot} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Add Root</button>
            </div>
            {tree.length === 0 ? <p>No positions defined.</p> : traverse(tree)}
        </div>
    );
};

const OrganizationDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [org, setOrg] = useState<any>(null);

    useEffect(() => {
        if (id) {
            getOrganization(id).then(setOrg).catch(console.error);
        }
    }, [id]);

    if (!org) return <div>Loading...</div>;

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-2">{org.name}</h1>
            <p className="text-gray-500 mb-8">{org.description || 'No description'}</p>

            <div className="bg-white p-6 rounded shadow">
                <OrgStructure orgId={org.id} />
            </div>
        </div>
    );
};

export default OrganizationDetail;
