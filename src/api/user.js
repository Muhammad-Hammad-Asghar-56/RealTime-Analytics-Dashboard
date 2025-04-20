import axios from "axios";
import BackendURL from "./BackendConstant.js";

const UserApi = {
    // Register a new user
    register: async (email, password) => {
        try {
            const response = await axios.post(`${BackendURL}users/register`, {
                email,
                password,
            });

            // Handle success: Return response data
            return response.data;
        } catch (error) {
            // Handle error: Log or return error message
            console.error('Error registering user:', error);
            throw error.response ? error.response.data : error;
        }
    },

    // Login an existing user
    login: async (email, password) => {
        try {
            const response = await axios.post(`${BackendURL}users/login`, {
                email,
                password,
            });

            // Handle success: Return response data
            return response.data;
        } catch (error) {
            // Handle error: Log or return error message
            console.error('Error logging in user:', error);
            throw error.response ? error.response.data : error;
        }
    },
};

export default UserApi;
