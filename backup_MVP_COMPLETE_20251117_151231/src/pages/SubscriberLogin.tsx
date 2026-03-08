// src/pages/SubscriberLogin.tsx - UPDATED WITH DATABASE AUTH
// PRODUCTION LOGIN WITH DATABASE AUTHENTICATION

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SubscriberLogin.css';

interface SubscriptionData {
    valid: boolean;
    status?: string;
    plan?: string;
    error?: string;
    code?: string;
    details?: string;
}

interface AuthData {
    success: boolean;
    user?: any;
    error?: string;
    code?: string;
}

const SubscriberLogin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            console.log('🔐 [Login] Starting authentication process...');

            // Step 1: Authenticate with database
            const authResult = await authenticateWithDatabase(email, password);
            if (!authResult.success) {
                setError(authResult.error || 'Authentication failed');
                setIsLoading(false);
                return;
            }

            console.log('✅ [Login] Database authentication successful');

            // Step 2: Verify subscription status
            const subscriptionResult = await verifySubscriptionStatus(email);
            if (!subscriptionResult.valid) {
                handleSubscriptionError(subscriptionResult);
                setIsLoading(false);
                return;
            }

            console.log('✅ [Login] Subscription verification successful');

            // Step 3: Complete login process
            await completeLoginProcess(email, authResult.user, subscriptionResult);
            
            console.log('🎉 [Login] Login process completed successfully');
            navigate('/parent');

        } catch (error) {
            console.error('💥 [Login] Unexpected error:', error);
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const authenticateWithDatabase = async (email: string, password: string): Promise<AuthData> => {
        try {
            const response = await fetch('/api/auth/authenticate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
                signal: AbortSignal.timeout(10000)
            });

            if (!response.ok) {
                throw new Error(`Authentication service unavailable: ${response.status}`);
            }

            return await response.json();
            
        } catch (error) {
            console.error('❌ [Login] Database authentication failed:', error);
            
            // Fallback to localStorage for demo purposes
            return await authenticateWithLocalStorage(email, password);
        }
    };

    const authenticateWithLocalStorage = async (email: string, password: string): Promise<AuthData> => {
        console.log('🔄 [Login] Using localStorage fallback authentication');
        
        const userData = localStorage.getItem('paidUser');
        const storedEmail = localStorage.getItem('userEmail');

        if (!userData || !storedEmail) {
            return { success: false, error: 'No account found. Please set up your account first.' };
        }

        const user = JSON.parse(userData);
        if (user.email !== email || user.password !== password) {
            return { success: false, error: 'Invalid email or password.' };
        }

        return { 
            success: true, 
            user: { 
                id: 'demo-user', 
                email: user.email,
                name: user.name 
            } 
        };
    };

    const verifySubscriptionStatus = async (email: string): Promise<SubscriptionData> => {
        try {
            console.log('📋 [Login] Verifying subscription status with database...');
            
            const response = await fetch('/api/subscription/verify-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
                signal: AbortSignal.timeout(10000)
            });

            if (!response.ok) {
                throw new Error(`Subscription service unavailable: ${response.status}`);
            }

            const data: SubscriptionData = await response.json();
            return data;

        } catch (error) {
            console.error('❌ [Login] Database subscription verification failed:', error);
            
            // Fallback to localStorage verification
            return verifySubscriptionFallback(email);
        }
    };

    const verifySubscriptionFallback = (email: string): SubscriptionData => {
        console.log('🔄 [Login] Using fallback subscription verification');
        
        const userData = localStorage.getItem('paidUser');
        const subscriptionStatus = localStorage.getItem('subscriptionStatus');

        if (userData) {
            try {
                const user = JSON.parse(userData);
                if (user.email === email) {
                    const isActive = user.subscriptionStatus === 'active' || 
                                   user.status === 'active' ||
                                   user.isPaidUser === true;

                    if (isActive) {
                        return {
                            valid: true,
                            status: 'active',
                            plan: user.plan || 'family',
                            details: 'Using fallback verification'
                        };
                    }
                }
            } catch (error) {
                console.error('Fallback verification error:', error);
            }
        }

        return {
            valid: false,
            error: 'No active subscription found',
            code: 'NO_SUBSCRIPTION_FALLBACK'
        };
    };

    const handleSubscriptionError = (subscriptionResult: SubscriptionData) => {
        console.error('❌ [Login] Subscription error:', subscriptionResult);
        
        switch (subscriptionResult.code) {
            case 'USER_NOT_FOUND':
                setError('No account found with this email. Please check your email or contact support.');
                break;
            case 'NO_ACTIVE_SUBSCRIPTION':
                setError('No active subscription found. Please check your subscription status or contact support.');
                break;
            case 'DATABASE_ERROR':
                setError('Subscription service temporarily unavailable. Please try again later.');
                break;
            default:
                setError(subscriptionResult.error || 'Unable to verify subscription status. Please contact support.');
        }
    };

    const completeLoginProcess = async (email: string, user: any, subscriptionData: SubscriptionData) => {
        // Store session data
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userData', JSON.stringify(user));
        localStorage.setItem('subscriptionData', JSON.stringify(subscriptionData));
        localStorage.setItem('lastLogin', new Date().toISOString());

        console.log('✅ [Login] User session created:', user.email);
    };

    const handleForgotPassword = () => {
        navigate('/setup-password');
    };

    return (
        <div className="subscriber-login">
            <div className="login-container">
                <h1>Subscriber Login</h1>
                <p className="login-subtitle">
                    Access your Parent Dashboard and bilingual learning resources
                </p>
                
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            disabled={isLoading}
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            disabled={isLoading}
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="login-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Verifying...' : 'Sign In to Dashboard'}
                    </button>
                </form>
                
                <div className="login-links">
                    <button 
                        onClick={handleForgotPassword} 
                        className="link-btn"
                        disabled={isLoading}
                    >
                        Set Up Password / Forgot Password?
                    </button>
                </div>
                
                <div className="login-info">
                    <h3>Production System</h3>
                    <p>
                        Uses database authentication and subscription verification.
                        Fallback to demo data if services are unavailable.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SubscriberLogin;
