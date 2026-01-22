import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { validateEmail, validatePhone, validatePassword, validateOTP } from '../../utils/validators';

const LoginForm = () => {
    const { login, sendOTP } = useAuth();
    const [step, setStep] = useState('CREDENTIALS'); // CREDENTIALS or OTP
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Credentials Step
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // OTP Step
    const [otp, setOtp] = useState('');

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        // Validate inputs
        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }
        if (!validatePhone(phone)) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }
        if (!validatePassword(password)) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            const result = await sendOTP(email, phone, password);
            if (result.success) {
                setSuccess('OTP sent successfully!');
                setTimeout(() => setStep('OTP'), 1000);
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!validateOTP(otp)) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        try {
            const result = await login(email, phone, password, otp);
            if (!result.success) {
                setError(result.error);
            }
            // Success will automatically redirect via AuthContext/Router
        } catch (err) {
            setError('Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-8 py-8">
                <h2 className="text-3xl font-bold text-white text-center">
                    {step === 'CREDENTIALS' ? 'Welcome Back' : 'Verify Your Identity'}
                </h2>
                <p className="text-center text-orange-100 mt-2 text-sm">
                    {step === 'CREDENTIALS' 
                        ? 'Login with your credentials' 
                        : 'Enter the OTP sent to your phone'}
                </p>
            </div>

            {/* Body */}
            <div className="px-8 py-8">
                {/* Success Message */}
                {success && (
                    <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
                        <p className="text-green-700 font-medium">{success}</p>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                        <p className="text-red-700 font-medium">{error}</p>
                    </div>
                )}

                {step === 'CREDENTIALS' ? (
                    <form onSubmit={handleSendOTP} className="space-y-5">
                        {/* Email Field */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-3.5 text-gray-400">✉️</span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 outline-none transition-colors text-sm"
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* Phone Field */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Phone Number
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-3.5 text-gray-400">📱</span>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    placeholder="9876543210"
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 outline-none transition-colors text-sm"
                                    maxLength={10}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-3.5 text-gray-400">🔐</span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 outline-none transition-colors text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        {/* Test Credentials Hint */}
                        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                            <p className="text-xs font-semibold text-blue-900 mb-2">🧪 Test Credentials:</p>
                            <div className="text-xs text-blue-800 space-y-1">
                                <p><strong>Citizen:</strong> 9876543210 | password123</p>
                                <p><strong>Block Head:</strong> 9000000003 | password123</p>
                                <p><strong>Officer:</strong> 9000000004 | password123</p>
                                <p><strong>Worker:</strong> 9000000006 | password123</p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading || !email || !phone || !password}
                            className="w-full mt-8 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold py-3 rounded-xl hover:from-orange-600 hover:to-orange-500 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="inline-block animate-spin">⚙️</span>
                                    Sending OTP...
                                </span>
                            ) : (
                                'Continue with OTP'
                            )}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOTP} className="space-y-6">
                        {/* OTP Display */}
                        <div className="text-center mb-8">
                            <p className="text-gray-600 text-sm mb-2">Email:</p>
                            <p className="font-semibold text-gray-800">{email}</p>
                            <p className="text-gray-600 text-sm mt-3">OTP sent to:</p>
                            <p className="font-semibold text-gray-800">+91 {phone}</p>
                        </div>

                        {/* OTP Input */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Enter OTP Code
                            </label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="000000"
                                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 outline-none transition-colors text-center text-3xl tracking-widest font-bold"
                                maxLength={6}
                                autoFocus
                            />
                            <p className="mt-3 text-sm text-gray-500 text-center">
                                6-digit code sent to your phone
                            </p>
                        </div>

                        {/* Resend OTP */}
                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => {
                                    setStep('CREDENTIALS');
                                    setOtp('');
                                }}
                                className="text-orange-500 hover:text-orange-600 font-semibold text-sm"
                            >
                                Back to Credentials
                            </button>
                        </div>

                        {/* Verify Button */}
                        <button
                            type="submit"
                            disabled={loading || otp.length !== 6}
                            className="w-full mt-8 bg-gradient-to-r from-green-500 to-green-400 text-white font-bold py-3 rounded-xl hover:from-green-600 hover:to-green-500 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="inline-block animate-spin">⚙️</span>
                                    Verifying...
                                </span>
                            ) : (
                                '✓ Verify & Login'
                            )}
                        </button>
                    </form>
                )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-200">
                <p className="text-xs text-gray-600">
                    🔒 Your data is encrypted and secure
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
