import axios from "axios";
import { API_BASE_URL } from "./AuthApis";

const allBookings = async () => {
    // Implementation for fetching all bookings\
    const response = await axios.get(`${API_BASE_URL}/bookings`);
    return response.data;

}

interface Booking {
    serviceId: number;
    bookingDateTime: string;
    address: string;
    customerId: number;
}

const createBooking = async (bookingData: Booking) => {
    // Implementation for creating a new booking
    const response = await axios.post(`${API_BASE_URL}/bookings`, bookingData);

    return response.data;
}

const bookingByCustomerId = async (id: number) => {
    // Implementation for fetching a booking by ID
    const response = await axios.get(`${API_BASE_URL}/bookings/customer/${id}`);
    //list
    return response.data;
}

const deleteBooking = async (id: number) => {
    // Implementation for deleting a booking by ID
    const response = await axios.delete(`${API_BASE_URL}/bookings/${id}`);
    return response.data;
}

export { allBookings, createBooking, bookingByCustomerId, deleteBooking };