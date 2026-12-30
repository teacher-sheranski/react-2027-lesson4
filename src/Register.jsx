import React, { useState } from 'react'

export default function RegisterControlled() {
    const [username, setUsername] = useState('ploni almoni');

    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''
    });

    const changeUser = (ev) => {
        const input = ev.target;
        const key = input.name;

        // כל היוזר הישן
        // [key] תכונה ששמה כמו הערך שנשלח
        setUser(user => ({ ...user, [key]: input.value }));

        // console.log(user.username);
        // console.log(user['username']);
        // console.log(user[key]); // key מחפש תכונה ששמה כמו הערך של
        // console.log(user.key); // key מחפש תכונה שקוראים לה
    };

    return (
        <form>
            <div>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username"
                    value={user.name} onChange={changeUser} />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email"
                    value={user.email} onChange={changeUser} />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password"
                    value={user.password} onChange={changeUser} />
            </div>
            <button>Register</button>
        </form>
    )
}
