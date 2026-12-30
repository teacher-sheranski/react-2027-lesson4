import { useState } from 'react'
import { registerUser } from './api';

// טופס לא מבוקר - UnControlled
// הנתונים לא נשמרים בסטייט בכל שינוי
// משתמשים בהם רק בלחיצה על כפתור שליחה

export default function RegisterUnControlled2() {
    const [message, setMessage] = useState('');

    const saveUser = async (formData) => {
        // formData - name כל נתוני הטופס לפי

        // אוטומטית מונע פעולת ברירת מחדל - רענון הדף

        const user = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
        };
        try {
            await registerUser(user);
            setMessage('נרשמת בהצלחה');
        } catch {
            setMessage('ההרשמה נכשלה');
        }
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
            <p role="status">{message}</p>
        </form>
    )
}
