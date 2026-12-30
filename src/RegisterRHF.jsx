import { useForm } from 'react-hook-form';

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

    const mySubmit = (formData) => {
        // לא מגיע לכאן אם יש שגיאות כי הפונקציה לא תופעל
        console.log(Object.entries(formData));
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
                <input id='password' {...register('password', { minLength: 4, maxLength: 8 })} />
                {errors.password?.type === 'minLength' && <p style={{ color: 'red' }}>אורך מינימלי הוא 4 תווים</p>}
                {errors.password?.type === 'maxLength' && <p style={{ color: 'red' }}>אורך מקסימלי הוא 8 תווים</p>}
            </div>

            <button>OK</button>
        </form>
    );
}