import api from "../axios/axios";

export const authService = {
                    async csrfCookie() {
                        return api.get('/sanctum/csrf-cookie');
                    },
                    
    //                 async login(email, password) {
    //                     // La méthode login de Breeze attend email et password
    //                     const response = await axiosInstance.post('/login', { email, password });
    //                     return response.data;
    //                 },
    //                 
    //                 async register(name, email, password) {
    //                     // La méthode register de Breeze attend name, email et password
    //                     const response = await axiosInstance.post('/register', { name, email, password, password_confirmation: password });
    //                     return response.data;
    //                 },
    //                 
    //                 async logout() {
    //                     const response = await axiosInstance.post('/logout');
    //                     return response.data;
    //                 },

    //                 async getUser() {
    //                     const response = await axiosInstance.get('/user');
    //                     return response.data;
    //                 }
                };