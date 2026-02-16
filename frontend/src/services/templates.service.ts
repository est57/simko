import api from './auth.service';

export const getTemplates = async (organizationId: string) => {
    const response = await api.get(`/document-templates?organizationId=${organizationId}`);
    return response.data;
};

export const getTemplate = async (id: string) => {
    const response = await api.get(`/document-templates/${id}`);
    return response.data;
};

export const createTemplate = async (data: any) => {
    const response = await api.post('/document-templates', data);
    return response.data;
};

export const updateTemplate = async (id: string, data: any) => {
    const response = await api.patch(`/document-templates/${id}`, data);
    return response.data;
};

export const deleteTemplate = async (id: string) => {
    const response = await api.delete(`/document-templates/${id}`);
    return response.data;
};
