import { useId } from 'react';

export default function Field({ label, errors, ...props }) {
    // מספק איי-די ייחודי למופע קומפוננטה
    const id = useId();

    return (
        <div className='my-field'>
            <label htmlFor={id}>{label}</label>
            <input id={id} {...props} />
            {errors && <p className='error'>Error: {errors}</p>}
        </div>
    );
}