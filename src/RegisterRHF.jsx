import { useForm } from 'react-hook-form';
import { registerUser } from './api';

// useForm הוק שמוגדר בספריה שהתקנו
// מנהל נתוני טופס כולל ערכי ברירת מחדל, בדיקת שגיאות
// מתי ייבדקו השגיאות
export default function RegisterRHF() {
    const {
        register, // נקשר את האינפוטים למשתנים בהוק של הטופס
        handleSubmit, // פונקציה שתעטוף את פונקצית הסבמיט כדי לבצע כמו אקשן
        formState: { errors }, // errors אוביקט שמכיל את כל השגיאות
    } = useForm({
        defaultValues: { username: 'ploni almoni', email: 'example@gmail.com' }
    });

    const mySubmit = async (formData) => {
        // לא מגיע לכאן אם יש שגיאות כי הפונקציה לא תופעל
        try {
            await registerUser(formData);
            alert('נרשמת בהצלחה');
        } catch {
            alert('ההרשמה נכשלה');
        }
    };

    return (
        <form onSubmit={handleSubmit(mySubmit)}>
            <div>
                <label htmlFor="username">Username: </label>
                <input id='username' {...register('username', { required: true })} />
                {errors.username && <p style={{ color: 'red' }}>חובה לשלוח שם</p>}
            </div>
            <div>
                <label htmlFor="email">Email: </label>
                <input id='email' {...register('email', { pattern: /@/ })} />
                {errors.email && <p style={{ color: 'red' }}>חובה לשלוח מייל תקין</p>}
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input id='password' type="password" {...register('password')} />
                <p>{errors.password?.message}</p>
                {errors.password && <p style={{ color: 'red' }}>אורך מינימלי הוא 4 תווים</p>}
                {errors.password && <p style={{ color: 'red' }}>אורך מקסימלי הוא 8 תווים</p>}
            </div>

            <button>OK</button>
        </form>
    );
}