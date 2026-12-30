import axios from 'axios';
import { useEffect, useRef, useState } from 'react'
import Field from './Field';

// טופס לא מבוקר - UnControlled
// הנתונים לא נשמרים בסטייט בכל שינוי
// משתמשים בהם רק בלחיצה על כפתור שליחה

export default function RegisterUnControlled2() {
    const saveUser = (formData) => {
        // formData - name כל נתוני הטופס לפי

        // אוטומטית מונע פעולת ברירת מחדל - רענון הדף

        // const user = {
        //     username: formData.get('username'),
        //     email: formData.get('email'),
        //     password: formData.get('password'),
        // };
        const user = Object.fromEntries(formData);
        console.log(`send to server...`, user);
    };

    return (
        <form action={saveUser}>
            <div>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" defaultValue='ploni almoni' />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" />
            </div>
            <div>
                <label htmlFor="agree">אני מסכים לקבל מיילים:</label>
                {/* true אם לא שולחים ערך לפרופ הוא שווה */}
                <input type="checkbox" id="agree" name="agree" defaultChecked />
            </div>
            <button>Register</button>
        </form>
    )
}
