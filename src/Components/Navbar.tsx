import { Link } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../config/firebase';
import { signOut } from "firebase/auth";

export default function Navbar() {
    const [user] = useAuthState(auth);

    return (
        <header
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                color: '#fff',
                backgroundColor: '#1e90ff'
            }}
        >
            <h2>My Cool App</h2>

            <nav
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px'   // 🔥 This adds space between items
                }}
            >
                {user && (
                    <img
                        className="user-photo"
                        src={user.photoURL || ''}
                        alt="User Photo"
                        style={{ width: '35px', borderRadius: '50%' }}
                    />
                )}

                <Link style={{ color: '#fff', textDecoration: 'none' }} to="/">
                    Main
                </Link>

                {!user && (
                    <Link style={{ color: '#fff', textDecoration: 'none' }} to="/login">
                        Login
                    </Link>
                )}

                {user && (
                    <Link style={{ color: '#fff', textDecoration: 'none' }} to="/post">
                       create Post
                    </Link>
                )}

                {user && (
                    <button
                        onClick={() => signOut(auth)}
                        style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Sign Out
                    </button>
                )}
            </nav>
        </header>
    );
}