import axios from 'axios';

const USERS_API = 'https://adi-teacher-api.onrender.com/users';

export async function registerUser(user) {
    const response = await axios.post(`${USERS_API}/register`, {
        name: user.name ?? user.username,
        email: user.email,
        password: user.password,
    });
    return response.data;
}
