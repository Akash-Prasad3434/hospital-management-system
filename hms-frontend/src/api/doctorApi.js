import axiosInstance from './axiosInstance';

export const getAllDoctors = () => 
    axiosInstance.get('/doctors');

export const addDoctor = (doctor) => 
    axiosInstance.post('/doctors', doctor);