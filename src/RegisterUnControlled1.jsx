import { useEffect, useRef, useState } from 'react'
import { registerUser } from './api';

// טופס לא מבוקר - UnControlled
// הנתונים לא נשמרים בסטייט בכל שינוי
// משתמשים בהם רק בלחיצה על כפתור שליחה

// מתי נשתמש - useRef
// לטפסים פשוטים, ללא בדיקות תקינות בעת הקלדה
// גם כאשר נרצה לתפוס תגית שעל המסך
export default function RegisterUnControlled1() {
    const usernameInput = useRef(null);
    const emailInput = useRef(null);
    const passwordInput = useRef(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        passwordInput.current.focus();
    }, []);

    const saveUser = async (ev) => {
        // למנוע פעולת ברירת מחדל - רענון הדף
        ev.preventDefault();

        const user = {
            username: usernameInput.current.value,
            email: emailInput.current.value,
            password: passwordInput.current.value,
        };
        try {
            await registerUser(user);
            setMessage('נרשמת בהצלחה');
        } catch {
            setMessage('ההרשמה נכשלה');
        }
    };

    return (
        <form onSubmit={saveUser}>
            <div>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" ref={usernameInput} />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" ref={emailInput} />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" ref={passwordInput} />
            </div>
            <button>Register</button>
            <p role="status">{message}</p>
        </form>
    )
}
