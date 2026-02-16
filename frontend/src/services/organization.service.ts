import api from './auth.service';

export const getOrganizations = async () => {
    const response = await api.get('/organizations');
    return response.data;
};

export const createOrganization = async (data: any) => {
    const response = await api.post('/organizations', data);
    return response.data;
};

export const getOrganization = async (id: string) => {
    const response = await api.get(`/organizations/${id}`);
    return response.data;
};

export const updateOrganization = async (id: string, data: any) => {
    const response = await api.patch(`/organizations/${id}`, data);
    return response.data;
};
