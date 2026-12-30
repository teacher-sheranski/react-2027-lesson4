import axios from 'axios';
import { useEffect, useRef, useState } from 'react'
import Field from './Field';

// טופס לא מבוקר - UnControlled
// הנתונים לא נשמרים בסטייט בכל שינוי
// משתמשים בהם רק בלחיצה על כפתור שליחה

// מתי נשתמש - useRef
// לטפסים פשוטים, ללא בדיקות תקינות בעת הקלדה
// גם כאשר נרצה לתפוס תגית שעל המסך
export default function RegisterUnControlled1() {
    const usernameInput = useRef();
    const emailInput = useRef();
    const passwordInput = useRef();

    useEffect(() => {
        passwordInput.current.focus();
    }, []);

    const saveUser = (ev) => {
        // למנוע פעולת ברירת מחדל - רענון הדף
        ev.preventDefault();

        const user = {
            username: usernameInput.current.value,
            email: emailInput.current.value,
            password: passwordInput.current.value,
        };
        console.log(`send to server...`, user);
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
        </form>
    )
}
