import axios from 'axios';

export const API_BASE_URL = 'http://localhost:8080/api';


const signup = async(name: string , email: string , password: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/users/signup`, {name, email, password});
        console.log("Signup response:", response.data);
        return response.data;
    } catch (error) {
        throw error;
    }
}

const signin = async(email : string , password: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/users/signin`, {email, password});
        console.log("Signin response:", response.data);
        localStorage.setItem('userId', response.data.user.id);
        return response.data;
    } catch (error) {
        throw error;
    }
}

const getUsers = async() => {
    try {
        const response = await axios.get(`${API_BASE_URL}/users`); 
        return response.data;
    } catch (error) {
        throw error;
    }

}

const getUser = async(id : number) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/users/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export { signup , signin , getUsers , getUser };     