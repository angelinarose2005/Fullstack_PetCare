import axios from "axios";

const API = axios.create({
    baseURL: "https://fullstack-pet-care.vercel.app/api"
});

export default API;