import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Dumbbell, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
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
                        Reset your password
                    </h2>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>

                <Card className="glass-card border-t border-white/20">
                    <CardHeader>
                        <CardTitle className="text-center">{submitted ? 'Check your email' : 'Forgot Password'}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {submitted ? (
                            <div className="text-center space-y-4">
                                <div className="p-4 bg-green-500/10 text-green-600 rounded-lg">
                                    We have sent a password reset link to <strong>{email}</strong>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Didn't receive the email? Check your spam folder or try again.
                                </p>
                                <Button variant="outline" onClick={() => setSubmitted(false)} className="w-full">
                                    Try another email
                                </Button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <Input
                                    label="Email address"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="john@example.com"
                                />

                                <Button type="submit" className="w-full">
                                    Send Reset Link
                                </Button>
                            </form>
                        )}
                    </CardContent>
                    <CardFooter className="justify-center">
                        <NavLink to="/login" className="flex items-center text-sm font-medium text-primary hover:text-primary/90">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to sign in
                        </NavLink>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};

export default ForgotPassword;
