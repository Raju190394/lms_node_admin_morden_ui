import api from './api';

export interface Qualification {
    id: number;
    name: string;
    code: string | null;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface QualificationFilters {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
}

export interface QualificationListResponse {
    data: Qualification[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export const qualificationService = {
    getAll: async (filters: QualificationFilters = {}) => {
        const response = await api.get<QualificationListResponse>('/qualifications', {
            params: filters
        });
        return response.data;
    },

    getActive: async () => {
        const response = await api.get<{ data: Qualification[] }>('/qualifications/list');
        return response.data;
    },

    create: async (data: Partial<Qualification>) => {
        const response = await api.post<{ data: Qualification; message: string }>('/qualifications', data);
        return response.data;
    },

    update: async (id: number, data: Partial<Qualification>) => {
        const response = await api.put<{ data: Qualification; message: string }>(`/qualifications/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete<{ message: string }>(`/qualifications/${id}`);
        return response.data;
    }
};
