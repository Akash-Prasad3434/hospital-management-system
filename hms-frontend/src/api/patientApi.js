import axiosInstance from './axiosInstance';

export const getAllPatients = () => 
    axiosInstance.get('/patients');

export const addPatient = (patient) => 
    axiosInstance.post('/patients', patient);