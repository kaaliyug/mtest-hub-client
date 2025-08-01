import axios from "axios";

export const axiosInstance = axios.create({
    // baseURL: "http://localhost:3003/api",
    baseURL: "https://mtest-hub-oor4.onrender.com/api",
})