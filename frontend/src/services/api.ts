import axios from 'axios';
import { Property } from '../types/Property';

const api = axios.create({
  baseURL: 'http://localhost:3001/api/v1',
  timeout: 10000,
});

export const getProperties = async (): Promise<Property[]> => {
  const response = await api.get<Property[]>('/properties');
  return response.data;
};

export const getPropertyById = async (id: number): Promise<Property> => {
  const response = await api.get<Property>(`/properties/${id}`);
  return response.data;
};

export const propertyService = {
  async getAll(): Promise<Property[]> {
    const response = await api.get<Property[]>('/properties');
    return response.data;
  },

  async getById(id: number): Promise<Property> {
    const response = await api.get<Property>(`/properties/${id}`);
    return response.data;
  },
};

export default api;