import {auth,provider} from '../config/firebase';
import { signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
    const loginwithgoogle = async () => {
        const result = await signInWithPopup(auth, provider);
        console.log(result);
            navigate('/');
            
    };

    return (
        <div>   
            <h1>sign in </h1>
            <button onClick={loginwithgoogle}>Sign in with Google</button>
        </div>
    );
}