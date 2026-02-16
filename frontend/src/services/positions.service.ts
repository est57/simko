import api from './auth.service';

export const getPositionsTree = async (organizationId: string) => {
    const response = await api.get('/positions/tree', { params: { organizationId } });
    return response.data;
};

export const createPosition = async (data: any) => {
    const response = await api.post('/positions', data);
    return response.data;
};

export const updatePosition = async (id: string, data: any) => {
    const response = await api.patch(`/positions/${id}`, data);
    return response.data;
};

export const deletePosition = async (id: string) => {
    const response = await api.delete(`/positions/${id}`);
    return response.data;
};

export const assignUserToPosition = async (data: any) => {
    const response = await api.post('/positions/assign', data);
    return response.data;
};
