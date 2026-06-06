import axiosInstance from './axiosInstance';

export const getAllAppointments = () => 
    axiosInstance.get('/appointments');

export const bookAppointment = (data) => 
    axiosInstance.post('/appointments', data);

export const updateStatus = (id, status) => 
    axiosInstance.put(`/appointments/${id}/status`, { status });