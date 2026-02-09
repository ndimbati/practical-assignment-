import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

function Logout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Add logout logic here if needed (e.g., clear session, tokens)
        try {
            localStorage.removeItem('isAuthenticated');
        } catch (e) {
            console.warn('Unable to access localStorage to clear auth flag', e);
        }
        navigate('/login');
    };

    return (
        <div className="logout">
            <div className="centered-content">
                <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <LogOut size={28} />
                    Logout
                </h3>
                <p>Are you sure you want to logout?</p>
                <button onClick={handleLogout} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
}

export default Logout;
