import { useActionState } from 'react'
import { useFormStatus } from 'react-dom';
import { registerUser } from './api';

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
    const [myState, myAction] = useActionState(register, { user: { username: 'ploni almoni' } });

    // נתונים קודמים מהטופס, ונתונים נוכחיים
    async function register(_prev, formData) {
        // הופכת את הדיקשנרי לאוביקט שאותו נשלח לשרת
        const user = Object.fromEntries(formData);

        try {
            await registerUser(user);
        } catch {
            return { error1: 'ההרשמה נכשלה', user };
        }
        return { message1: 'נרשמת בהצלחה', user: { username: '', email: '' } };
    }

    return (
        <form action={myAction}>
            <input name="username" defaultValue={myState.user.username} />
            <input name="email" type="email" defaultValue={myState.user.email} />

            <SubmitButton />
            <p role="status">{myState.error1 || myState.message1}</p>
        </form>
    )
}
