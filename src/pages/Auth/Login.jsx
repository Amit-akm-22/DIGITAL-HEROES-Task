import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Dumbbell } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!login(email, password)) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-blue-500/10 to-purple-500/10 pointer-events-none" />

            <div className="w-full max-w-md space-y-8 z-10">
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-4">
                        <Dumbbell className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-center text-3xl font-bold tracking-tight text-foreground">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                        Or{' '}
                        <NavLink to="/register" className="font-medium text-primary hover:text-primary/90">
                            start your 14-day free trial
                        </NavLink>
                    </p>
                </div>

                <Card className="glass-card border-t border-white/20">
                    <CardHeader>
                        <CardTitle className="text-center">Welcome Back</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <Input
                                label="Email address"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="john@example.com"
                            />

                            <div>
                                <Input
                                    label="Password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                />
                                <div className="flex items-center justify-end mt-1">
                                    <NavLink to="/forgot-password" class="text-xs font-medium text-primary hover:text-primary/90">
                                        Forgot password?
                                    </NavLink>
                                </div>
                            </div>

                            {error && <p className="text-red-500 text-sm">{error}</p>}

                            <Button type="submit" className="w-full">
                                Sign in
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center">
                        <p className="text-xs text-muted-foreground">
                            By signing in, you agree to our{' '}
                            <a href="#" className="underline">Terms of Service</a>{' '}
                            and{' '}
                            <a href="#" className="underline">Privacy Policy</a>.
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};

export default Login;
