import axios from "axios";
import { API_BASE_URL } from "./AuthApis";


const getAllServices = async () => {
    // Implementation for fetching all services
    const response = await axios.get(`${API_BASE_URL}/services`);
    return response.data;   
}

interface Service {
name: string;
description: string;
price: number;
durationMinutes: number;
}

interface ServiceResponse {
    id : number;
    name: string;
    description: string;
    price: number;
    durationMinutes: number;
}


const createService = async (serviceData: Service) : Promise<ServiceResponse> => {
    // Implementation for creating a new service
    const response = await axios.post(`${API_BASE_URL}/services`, serviceData);
    return response.data;
}

const getServiceById = async (id: number) => {
    // Implementation for fetching a service by ID
    const response = await axios.get(`${API_BASE_URL}/services/${id}`);
    return response.data;
}

const deleteService = async (id: number) => {
    // Implementation for deleting a service by ID
    const response = await axios.delete(`${API_BASE_URL}/services/${id}`);
    return response.data;
}

export { getAllServices , createService , getServiceById , deleteService };