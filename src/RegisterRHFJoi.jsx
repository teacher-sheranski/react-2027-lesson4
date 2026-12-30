import { joiResolver } from "@hookform/resolvers/joi"
import { useForm } from "react-hook-form"
import { useState } from "react"
import Joi from "joi"
import { registerUser } from './api';

const mySchema = Joi.object({
    username: Joi.string().pattern(/^[A-Za-z ]+$/).required()
        .messages({
            'string.pattern.base': 'שם המשתמש חייב להכיל אותיות באנגלית ורווחים בלבד',
            'string.empty': 'חובה לשלוח שם',
            'any.required': 'חובה לשלוח שם'
        }),
    email: Joi.string().email({ tlds: { allow: false } }).required()
        .messages({
            'string.email': 'חובה לשלוח כתובת מייל תקינה',
            'string.empty': 'חובה לשלוח כתובת מייל',
            'any.required': 'חובה לשלוח כתובת מייל'
        }),
    password: Joi.string().min(4).max(8).required()
        .messages({
            'string.min': 'אורך מינימלי הוא 4 תווים',
            'string.max': 'אורך מקסימלי הוא 8 תווים',
            'string.empty': 'חובה לשלוח סיסמה',
            'any.required': 'חובה לשלוח סיסמה'
        })
});

export default function RegisterRHFJoi() {
    const [message, setMessage] = useState('');
    const {
        register, // נקשר את האינפוטים למשתנים בהוק של הטופס
        handleSubmit, // פונקציה שתעטוף את פונקצית הסבמיט כדי לבצע כמו אקשן
        formState: { errors }, // errors אוביקט שמכיל את כל השגיאות
    } = useForm({
        resolver: joiResolver(mySchema),
        defaultValues: { username: 'ploni almoni', email: 'example@gmail.com' }
    });

    const mySubmit = async (formData) => {
        // לא מגיע לכאן אם יש שגיאות כי הפונקציה לא תופעל
        try {
            await registerUser(formData);
            setMessage('נרשמת בהצלחה');
        } catch {
            setMessage('ההרשמה נכשלה');
        }
    };

    return (
        <form onSubmit={handleSubmit(mySubmit)}>
            
            <div>
                <label htmlFor="username">Username: </label>
                <input {...register('username')} id='username' />
                {errors.username?.message && <p style={{ color: 'red' }}>{errors.username.message}</p>}
            </div>
            <div>
                <label htmlFor="email">Email: </label>
                <input {...register('email')} id='email' />
                {errors.email?.message && <p style={{ color: 'red' }}>{errors.email.message}</p>}
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input {...register('password')} id='password' type="password" />
                {errors.password?.message && <p style={{ color: 'red' }}>{errors.password.message}</p>}
            </div>

            <button>OK</button>
            <p role="status">{message}</p>
        </form>
    );
}