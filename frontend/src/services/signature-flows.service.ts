import api from './auth.service';

export const getSignatureFlows = async (templateId: string) => {
    const response = await api.get(`/signature-flows?templateId=${templateId}`);
    return response.data;
};

export const createSignatureFlow = async (data: any) => {
    const response = await api.post('/signature-flows', data);
    return response.data;
};

export const updateSignatureFlow = async (id: string, data: any) => {
    const response = await api.patch(`/signature-flows/${id}`, data);
    return response.data;
};

export const deleteSignatureFlow = async (id: string) => {
    const response = await api.delete(`/signature-flows/${id}`);
    return response.data;
};
