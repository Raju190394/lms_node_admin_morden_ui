import api from './api';

const ATTENDANCE_API_URL = '/attendance';

export interface Attendance {
    id: number;
    userId: number;
    date: string;
    checkIn: string;
    checkOut?: string;
    location: string;
    photo: string;
    status: string;
    user?: {
        name: string;
        email: string;
        role: string;
    };
    createdAt: string;
    updatedAt: string;
}

export const attendanceService = {
    checkIn: async (formData: FormData) => {
        const response = await api.post(`${ATTENDANCE_API_URL}/check-in`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    checkOut: async () => {
        const response = await api.post(`${ATTENDANCE_API_URL}/check-out`);
        return response.data;
    },

    getMyAttendance: async (page = 1, limit = 10) => {
        const response = await api.get(`${ATTENDANCE_API_URL}/my-logs`, {
            params: { page, limit },
        });
        return response.data;
    },

    getAllAttendance: async (page = 1, limit = 10, date?: string, userName?: string) => {
        const response = await api.get(`${ATTENDANCE_API_URL}`, {
            params: { page, limit, date, userName },
        });
        return response.data;
    },

    manualAttendance: async (data: any) => {
        const response = await api.post(`${ATTENDANCE_API_URL}/manual`, data);
        return response.data;
    },
};
