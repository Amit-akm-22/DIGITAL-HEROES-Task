import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Moon, Bell, Ruler, Lock, LogOut } from 'lucide-react';
import { cn } from '../components/ui/Button'; // Import cn utility

const Switch = ({ checked, onChange }) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            checked ? "bg-primary" : "bg-input"
        )}
    >
        <span
            className={cn(
                "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform duration-200 ease-in-out",
                checked ? "translate-x-5" : "translate-x-0"
            )}
        />
    </button>
);

const Settings = () => {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const [notifications, setNotifications] = useState(true);
    const [units, setUnits] = useState('metric');

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Account Settings</h1>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <img
                                src={user?.avatar || 'https://ui-avatars.com/api/?name=User'}
                                alt="Avatar"
                                className="h-20 w-20 rounded-full border-2 border-primary/20"
                            />
                            <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 rounded-full border-2 border-background"></div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">{user?.name}</h3>
                            <p className="text-sm text-muted-foreground">{user?.email}</p>
                            <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Full Name" defaultValue={user?.name} />
                        <Input label="Email" defaultValue={user?.email} disabled />
                    </div>
                    <div className="flex justify-end">
                        <Button>Save Changes</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-full text-primary">
                                <Moon size={20} />
                            </div>
                            <div>
                                <p className="font-medium">Dark Appearance</p>
                                <p className="text-sm text-muted-foreground">Adjust the appearance of the app.</p>
                            </div>
                        </div>
                        <Switch
                            checked={theme === 'dark'}
                            onChange={toggleTheme}
                        />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-full text-primary">
                                <Bell size={20} />
                            </div>
                            <div>
                                <p className="font-medium">Notifications</p>
                                <p className="text-sm text-muted-foreground">Receive daily workout reminders.</p>
                            </div>
                        </div>
                        <Switch
                            checked={notifications}
                            onChange={(val) => setNotifications(val)}
                        />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-full text-primary">
                                <Ruler size={20} />
                            </div>
                            <div>
                                <p className="font-medium">Units</p>
                                <p className="text-sm text-muted-foreground">Use Metric (kg/cm) or Imperial (lb/ft).</p>
                            </div>
                        </div>
                        <div className="flex bg-muted rounded-lg p-1">
                            <button
                                onClick={() => setUnits('metric')}
                                className={cn(
                                    "px-3 py-1 text-sm rounded-md transition-all font-medium",
                                    units === 'metric' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Metric
                            </button>
                            <button
                                onClick={() => setUnits('imperial')}
                                className={cn(
                                    "px-3 py-1 text-sm rounded-md transition-all font-medium",
                                    units === 'imperial' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Imperial
                            </button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="pt-4">
                <Button variant="ghost" onClick={logout} className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log Out
                </Button>
            </div>
        </div>
    );
};

export default Settings;
