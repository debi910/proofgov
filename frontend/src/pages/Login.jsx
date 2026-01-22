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
        <div className="min-h-screen bg-white flex items-center justify-center">
            {/* Left Side - Form Container */}
            <div className="w-full lg:w-1/2 px-8 py-12 flex flex-col justify-center max-w-md mx-auto lg:mx-0 lg:pr-16">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">PG</span>
                        </div>
                        <span className="text-2xl font-bold text-gray-900">ProofGov</span>
                    </div>
                </div>
                <LoginForm />
            </div>

            {/* Right Side - Rich Preview */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-900 p-12 flex-col justify-center items-center rounded-2xl mr-8" style={{ height: '600px' }}>
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-3">Effortlessly manage your grievances</h2>
                    <p className="text-lg text-blue-100 mb-10">Track, verify, and resolve public complaints with complete transparency and citizen control.</p>
                    
                    {/* Dashboard Preview */}
                    <div className="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform duration-300">
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-3 text-white">
                                <div className="font-bold text-lg">156</div>
                                <div className="text-xs text-blue-100">Total</div>
                            </div>
                            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-3 text-white">
                                <div className="font-bold text-lg">98</div>
                                <div className="text-xs text-green-100">Resolved</div>
                            </div>
                            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-3 text-white">
                                <div className="font-bold text-lg">58</div>
                                <div className="text-xs text-orange-100">Pending</div>
                            </div>
                        </div>
                        <div className="text-left">
                            <div className="text-xs font-semibold text-gray-600 mb-2">Recent Complaints</div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center text-sm border-b pb-2">
                                    <span className="text-gray-700">Water Leak</span>
                                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Resolved</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b pb-2">
                                    <span className="text-gray-700">Road Damage</span>
                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">In Progress</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-700">Light Issue</span>
                                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">Pending</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
