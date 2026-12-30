import { useState } from 'react'
import Field from './Field';
import { registerUser } from './api';

export default function RegisterControlled() {
    const [user, setUser] = useState({
        username: 'ploni almoni',
        email: '',
        password: '',
        address: ''
    });
    const [errors, setErrors] = useState({});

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

    const checkErrors1 = () => {
        console.log('check');
        
        const errors = {};
        let correct = true;
        if (user.username.length < 2) {
            errors.username = "username must contains at least 2 characters";
            correct = false;
        }

        if (!user.email.includes('@')) {
            errors.email = "invalid email";
            correct = false;
        }

        if (user.password.length < 8) {
            errors.password = "password must contains at least 8 characters";
            correct = false;
        }

        console.log(errors);
        
        setErrors(errors);
        return correct;
    };

    const saveUser = async (ev) => {
        // למנוע פעולת ברירת מחדל - רענון הדף
        ev.preventDefault();
        
        if (checkErrors1()) {
            try {
                await registerUser(user);
                alert('נרשמת בהצלחה');
            } catch {
                alert('ההרשמה נכשלה');
            }
        }
    };

    return (
        <form onSubmit={saveUser}>
            <div>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username"
                    value={user.username} onChange={changeUser} />
                {errors.username && <p className='error'>Error: {errors.username}</p>}
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email"
                    value={user.email} onChange={changeUser} />
                <p className='error'>{errors.email}</p>
            </div>
            {/* <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password"
                    value={user.password} onChange={changeUser} />
                <p className='error'>{errors.password}</p>
            </div> */}

            <Field label='Password:' name='password' type='password'
                errors={errors.password} value={user.password} onChange={changeUser} />

            <Field label='Address:' name='address' className='my-input'
                errors={errors.address} value={user.address} onChange={changeUser} />
            
            <button>Register</button>
        </form>
    )
}
