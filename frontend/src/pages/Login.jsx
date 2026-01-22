import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/auth/LoginForm';

const Login = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-300 to-orange-200 flex items-center justify-center p-4">
            {/* Left Side - Info */}
            <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12">
                <h1 className="text-5xl font-bold text-white mb-6">ProofGov</h1>
                <p className="text-2xl text-white mb-4">Transparent Grievance Redressal</p>
                <p className="text-lg text-white/90 mb-6">
                    Track, verify, and resolve public complaints with complete transparency and citizen control.
                </p>
                <ul className="space-y-3 text-white">
                    <li className="flex items-center gap-3">
                        <span className="text-3xl">✓</span>
                        <span>Citizen-verified work completion</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="text-3xl">✓</span>
                        <span>Immutable proof of actions</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="text-3xl">✓</span>
                        <span>Complete transparency</span>
                    </li>
                </ul>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 max-w-md">
                <LoginForm />
            </div>
        </div>
    );
};

export default Login;
