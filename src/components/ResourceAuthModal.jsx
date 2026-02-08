import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';
import { useAttribution } from '../hooks/use-attribution';
import { IconGoogle, IconLinkedin } from './Icons';
import { FloatingLabelInput } from './ui/floating-label-input';
import { FloatingLabelPasswordInput } from './ui/floating-label-password-input';

const AUTH_BASE_URL = 'https://auth.findmyorbit.com/auth';

const ResourceAuthModal = ({ isOpen, onClose, onSuccess, initialEmail = '', initialName = '' }) => {
    const [view, setView] = useState('signup'); // 'signup' | 'login'
    const [formData, setFormData] = useState({
        email: initialEmail,
        password: '',
        name: initialName
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { getAttributionData } = useAttribution();

    useEffect(() => {
        if (isOpen) {
            setFormData(prev => ({
                ...prev,
                email: initialEmail || '',
                name: initialName || ''
            }));
        }
    }, [isOpen, initialEmail, initialName]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const redirectToProvider = (provider) => {
        const path = provider === 'google' ? '/google' : '/linkedin';
        window.location.assign(`${AUTH_BASE_URL}${path}`);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const endpoint = view === 'signup' ? `${AUTH_BASE_URL}/signup` : `${AUTH_BASE_URL}/login`;

        try {
            // Retrieve attribution data (only for signup)
            let payload = { ...formData };
            if (view === 'signup') {
                const attribution = getAttributionData();
                payload = { ...payload, ...attribution };
            }

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload),
                credentials: 'include' // Important for session cookies
            });

            const data = await response.json();

            if (!response.ok) {
                // Check for 409 Conflict (User already exists)
                if (response.status === 409 && data.data) {
                    const { provider, next } = data.data;
                    const nextProvider = next || provider;

                    if (nextProvider === 'google' || nextProvider === 'linkedin') {
                        redirectToProvider(nextProvider);
                        return; // Stop execution
                    } else if (nextProvider === 'local') {
                        // Switch to login view and pre-fill email
                        setView('login');
                        setFormData(prev => ({ ...prev, email: data.data.email }));
                        setError('Account already exists. Please sign in with your password.');
                        return; // Stop execution
                    }
                }
                throw new Error(data.message || 'Authentication failed');
            }

            // Success!
            onSuccess(data.user);
            onClose();
        } catch (err) {
            // Handle existing user redirection
            if (err.message && err.message.includes('Account already exists')) {
                // We need to parse the error object from the response if possible, 
                // but fetch throws on non-2xx if we manually throw. 
                // Let's adjust the catch block to handle the error data we passed.
                // Since we threw 'new Error(data.message)' we lost the data object.
                // We need to refactor the try/catch to access 'data'.
                setError(err.message);
            } else {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] max-h-[94vh] overflow-y-auto my-[3vh] bg-white text-gray-900 border-gray-200 p-8 sm:p-10 rounded-2xl">
                <DialogHeader className="mb-6">
                    <DialogTitle className="text-xl font-semibold font-instrument-sans">
                        {view === 'signup' ? 'Create your account' : 'Welcome back'}
                    </DialogTitle>
                    <DialogDescription className="text-gray-500 font-inter">
                        {view === 'signup'
                            ? 'Set a password to save your progress and access your download.'
                            : 'Log in to access your download.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4 font-inter">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}

                    {view === 'signup' && (
                        <FloatingLabelInput
                            id="name"
                            name="name"
                            label="Name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                        />
                    )}

                    <FloatingLabelInput
                        id="email"
                        name="email"
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                    />

                    <FloatingLabelPasswordInput
                        id="password"
                        name="password"
                        label="Password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        minLength={6}
                    />

                    <Button
                        type="submit"
                        className="w-full mt-6 h-14 rounded-full text-base font-medium bg-neutral-950 text-white hover:bg-neutral-800"
                        disabled={loading}
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {view === 'signup' ? 'Continue' : 'Continue'}
                    </Button>

                    <div className="text-center text-sm text-gray-500 mt-2">
                        {view === 'signup' ? 'Already have an account? ' : "Don't have an account? "}
                        <button
                            type="button"
                            className="text-[#4070f4] hover:underline"
                            onClick={() => {
                                setView(view === 'signup' ? 'login' : 'signup');
                                setError('');
                            }}
                        >
                            {view === 'signup' ? 'Sign in' : 'Sign up'}
                        </button>
                    </div>

                    <div className='relative my-2'>
                        <div className='absolute inset-0 flex items-center'>
                            <span className='w-full border-t border-gray-200' />
                        </div>
                        <div className='relative flex justify-center text-xs uppercase'>
                            <span className='bg-white px-2 text-gray-500'>
                                OR
                            </span>
                        </div>
                    </div>

                    <div className='flex flex-col gap-3 mt-2'>
                        <Button
                            variant='outline'
                            className='w-full h-14 rounded-full justify-start pl-6 text-base font-normal relative border-gray-200 hover:bg-gray-50 text-gray-700'
                            type='button'
                            disabled={loading}
                            onClick={() => redirectToProvider('google')}
                        >
                            <IconGoogle className='mr-3 size-5.5 relative left-2' />
                            <span className="ml-0">Continue with Google</span>
                        </Button>
                        <Button
                            variant='outline'
                            className='w-full h-14 rounded-full justify-start pl-6 text-base font-normal relative border-gray-200 hover:bg-gray-50 text-gray-700'
                            type='button'
                            disabled={loading}
                            onClick={() => redirectToProvider('linkedin')}
                        >
                            <IconLinkedin className='mr-3 size-5.5 relative left-2' />
                            <span className="ml-0">Continue with LinkedIn</span>
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default ResourceAuthModal;
