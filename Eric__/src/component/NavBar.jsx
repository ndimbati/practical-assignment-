import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, Home, Info, Users, Mail, LogOut } from 'lucide-react';

function NavBar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const menuRef = useRef(null);

    // Close menu on route change
    useEffect(() => {
        try {
            setIsOpen(false);
        } catch (error) {
            console.error('Error closing menu on route change:', error);
        }
    }, [location]);

    // Close menu on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="nav" ref={menuRef}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <button onClick={() => setIsOpen(!isOpen)} className="hamburger" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                {isOpen && (
                    <div className="nav-menu open" style={{ display: 'flex', flexDirection: 'column' }}>
                        <Link to="/" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Home size={18} /> Home
                        </Link>
                        <Link to="/about" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Info size={18} /> About
                        </Link>
                        <Link to="/team" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Users size={18} /> Team
                        </Link>
                        <Link to="/contact" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Mail size={18} /> Contact
                        </Link>
                        <Link to="/logout" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <LogOut size={18} /> Logout
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
export default NavBar;


