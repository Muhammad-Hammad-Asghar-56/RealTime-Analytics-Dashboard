import axios from 'axios';
import BackendConstant from './BackendConstant';
const EVStation = {
    create: async (evStationData) => {
        try {
            // Send POST request to create a new EV station
            const response = await axios.post(`${BackendConstant}evstations/`, evStationData);

            // Handle the response (e.g., return the created station)
            return response.data;
        } catch (error) {
            // Handle any errors that occur during the request
            console.error('Error creating EV station:', error);
            throw error;
        }
    },
    get: async () => {
        try {
            const resposne = await axios.get(`${BackendConstant}evstations/`);
            return resposne.data;
        } catch (error) {
            throw error;
        }
    }
};

export default EVStation;
