import React, { useEffect, useState } from 'react';
import { getOrganizations, createOrganization } from '../../services/organization.service';
import { Link } from 'react-router-dom';

const OrganizationsPage: React.FC = () => {
    const [orgs, setOrgs] = useState<any[]>([]);
    const [newOrgName, setNewOrgName] = useState('');

    useEffect(() => {
        loadOrgs();
    }, []);

    const loadOrgs = async () => {
        try {
            const data = await getOrganizations();
            setOrgs(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreate = async () => {
        if (!newOrgName) return;
        try {
            await createOrganization({ name: newOrgName, slug: newOrgName.toLowerCase().replace(/ /g, '-') });
            setNewOrgName('');
            loadOrgs();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Organizations</h1>
            <div className="mb-6 flex gap-2">
                <input
                    type="text"
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="New Organization Name"
                    className="border p-2 rounded"
                />
                <button onClick={handleCreate} className="bg-blue-600 text-white px-4 py-2 rounded">
                    Create
                </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {orgs.map((org) => (
                    <Link to={`/organizations/${org.id}`} key={org.id} className="block p-4 border rounded hover:shadow-lg transition">
                        <h2 className="text-xl font-semibold">{org.name}</h2>
                        <p className="text-gray-500">{org.slug}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default OrganizationsPage;
