import API from "../config/apiConfig";

const getUserData = async() => {
    const token = localStorage.getItem('JWT_TOKEN'); 
    
    if(!token) {
        throw new Error('Token not provided'); 
    }

    try {
        const {data} = await API.get('/')
        
    } catch (error) {
        console.error(`Error, while get user data: ${error.message}`); 
        throw error
    }
}
