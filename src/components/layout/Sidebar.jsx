import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Dumbbell,
    CalendarDays,
    LineChart,
    Settings,
    LogOut,
    Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const links = [
        { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
        { name: 'Workouts', to: '/workouts', icon: Dumbbell },
        { name: 'Calendar', to: '/calendar', icon: CalendarDays },
        { name: 'Progress', to: '/progress', icon: LineChart },
        { name: 'Settings', to: '/settings', icon: Settings },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
        fixed top-0 left-0 z-50 h-screen w-64 transform transition-transform duration-300 ease-in-out
        bg-card border-r border-border
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
                <div className="flex h-16 items-center justify-center border-b border-border">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                        FitTrack
                    </h1>
                </div>

                <nav className="flex-1 space-y-2 p-4">
                    {links.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive
                                    ? 'bg-primary/10 text-primary font-medium'
                                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                }
              `}
                        >
                            <link.icon size={20} />
                            <span>{link.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-border">
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={handleLogout}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </Button>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
