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
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8">
                <h1 className="text-center text-3xl font-extrabold text-blue-600">
                    ProofGov
                </h1>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Citizen-Verified Grievance System
                </p>
            </div>
            <LoginForm />
        </div>
    );
};

export default Login;
