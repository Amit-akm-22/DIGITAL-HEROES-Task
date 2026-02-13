import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Dumbbell } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            register(name, email, password);
        } catch (err) {
            setError('Failed to create an account');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-purple-500/10 to-blue-500/10 pointer-events-none" />

            <div className="w-full max-w-md space-y-8 z-10">
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-4">
                        <Dumbbell className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-center text-3xl font-bold tracking-tight text-foreground">
                        Create your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <NavLink to="/login" className="font-medium text-primary hover:text-primary/90">
                            Sign in
                        </NavLink>
                    </p>
                </div>

                <Card className="glass-card border-t border-white/20">
                    <CardHeader>
                        <CardTitle className="text-center">Join FitTrack</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <Input
                                label="Full Name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                            />

                            <Input
                                label="Email address"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="john@example.com"
                            />

                            <Input
                                label="Password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a strong password"
                            />

                            {error && <p className="text-red-500 text-sm">{error}</p>}

                            <Button type="submit" className="w-full">
                                Create Account
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center">
                        <p className="text-xs text-muted-foreground text-center">
                            By registering, you agree to our{' '}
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

export default Register;
