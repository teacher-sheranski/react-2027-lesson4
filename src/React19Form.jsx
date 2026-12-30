import React, { useActionState } from 'react'
import { useFormStatus } from 'react-dom';

function SubmitButton() {
    // useActionState חייבת להיות בתוך טופס עם
    // אוטומטית ההוק הזה מחזיר האם אנחנו תוך כדי שליחה לשרת
    const { pending } = useFormStatus();
    return (
        <button disabled={pending}>
            {pending ? 'שולחת...' : 'הרשמה'}
        </button>
    );
}

export default function React19Form() {
    const [myState, myAction] = useActionState(register, { user: { name: 'ploni almoni' } });

    // נתונים קודמים מהטופס, ונתונים נוכחיים
    async function register(prev, formData) {
        // הופכת את הדיקשנרי לאוביקט שאותו נשלח לשרת
        const user = Object.fromEntries(formData);

        try {
            // בקשת פוסט לשרת ששולחים לה הבאדי
            await axios.post(
                'https://adi-teacher-api.onrender.com/users/register', user);
        } catch {
            return { error1: 'ההרשמה נכשלה', user };
        }
        return { message1: 'נרשמת בהצלחה', user: {} };
    }

    return (
        <form action={myAction}>
            <input name="name" defaultValue={myState.user.name} />
            <input name="email" type="email" defaultValue={myState.user.email} />

            <SubmitButton />
            <p>{myState.error1 || myState.message1}</p>
        </form>
    )
}
