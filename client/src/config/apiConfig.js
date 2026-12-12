import {create} from "axios"; 

const API = create({
    baseURL: import.meta.env.VITE_APP_MODE === 'dev' 
})