import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Dummy login logic
        if (email && password) {
            const dummyUser = {
                name: 'John Doe',
                email,
                avatar: 'https://ui-avatars.com/api/?name=John+Doe',
            };
            setUser(dummyUser);
            localStorage.setItem('user', JSON.stringify(dummyUser));
            navigate('/dashboard');
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login');
    };

    const register = (name, email, password) => {
        // Dummy register
        const dummyUser = {
            name,
            email,
            avatar: `https://ui-avatars.com/api/?name=${name}`,
        };
        setUser(dummyUser);
        localStorage.setItem('user', JSON.stringify(dummyUser));
        navigate('/dashboard');
        return true;
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
