import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import { Leaf } from 'lucide-react';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useApp();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/home";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        // NOTE: Password is not validated for this mock implementation
        if (!email) {
            setError('Please enter your email.');
            return;
        }
        const success = login(email, password);
        if (success) {
            navigate(from, { replace: true });
        } else {
            setError('No account found with that email. Please sign up.');
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <Leaf className="mx-auto h-12 w-auto text-primary" />
                    <h2 className="mt-6 text-3xl font-extrabold text-on-surface">
                        Welcome to EcoSmart
                    </h2>
                    <p className="mt-2 text-on-surface-secondary">
                        Sign in to manage your smart home.
                    </p>
                </div>
                <Card className="shadow-2xl">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="sr-only">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder:text-on-surface-secondary text-on-surface focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Email address"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder:text-on-surface-secondary text-on-surface focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Password"
                            />
                        </div>

                        {error && <p className="text-sm text-red-600">{error}</p>}

                        <div>
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-focus"
                            >
                                Sign in
                            </button>
                        </div>
                    </form>
                    <div className="text-center mt-6">
                        <p className="text-sm">
                            Don't have an account?{' '}
                            <Link to="/signup" className="font-medium text-primary hover:text-primary-focus">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Login;