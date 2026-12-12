const getUserData = async() => {
    const token = localStorage.getItem('JWT_TOKEN'); 
    
    if(!token) {
        throw new Error('Token not provided'); 
    }

    try {
        // const {data} = await 
        
    } catch (error) {
        console.error(`Error, while get user data: ${error.message}`); 
        throw error
    }
}
