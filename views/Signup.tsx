import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import { Leaf } from 'lucide-react';

const Signup: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { signup } = useApp();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name || !email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        // In this mock version, signup always succeeds if the email isn't taken.
        const success = signup(name, email, password);
        if (success) {
            navigate('/home', { replace: true });
        } else {
            // The context handles alerting the user for existing emails.
            setError('This email might already be in use.');
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <Leaf className="mx-auto h-12 w-auto text-primary" />
                    <h2 className="mt-6 text-3xl font-extrabold text-on-surface">
                        Create your account
                    </h2>
                    <p className="mt-2 text-on-surface-secondary">
                        Start saving energy and living smarter.
                    </p>
                </div>
                <Card className="shadow-2xl">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="name" className="sr-only">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder:text-on-surface-secondary text-on-surface focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Full Name"
                            />
                        </div>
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
                                required
                                value={password}
                                // FIX: Corrected typo from `e.g.target.value` to `e.target.value`.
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
                                Create Account
                            </button>
                        </div>
                    </form>
                    <div className="text-center mt-6">
                        <p className="text-sm">
                            Already have an account?{' '}
                            <Link to="/login" className="font-medium text-primary hover:text-primary-focus">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Signup;
