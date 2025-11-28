import axios from "axios";
import { API_BASE_URL } from "./AuthApis";

export interface ServiceInerface {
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


const getAllServices = async () => {
    // Implementation for fetching all services
    const response = await axios.get(`${API_BASE_URL}/services`);
    return response.data;   
}

const createService = async (serviceData: ServiceInerface) : Promise<ServiceResponse> => {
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