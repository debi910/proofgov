import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { validatePhone, validateOTP } from '../../utils/validators';

const LoginForm = () => {
    const { login, sendOTP } = useAuth();
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('PHONE'); // PHONE or OTP
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (!validatePhone(phone)) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const result = await sendOTP(phone);
            if (result.success) {
                setStep('OTP');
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
        if (!validateOTP(otp)) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const result = await login(phone, otp);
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
        <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                {step === 'PHONE' ? 'Login' : 'Verify OTP'}
            </h2>

            {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                    {error}
                </div>
            )}

            {step === 'PHONE' ? (
                <form onSubmit={handleSendOTP} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder="Enter 10 digit number"
                            className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                            maxLength={10}
                            autoFocus
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading || phone.length !== 10}
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? 'Sending...' : 'Send OTP'}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleVerifyOTP} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Enter OTP
                        </label>
                        <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            placeholder="XXXXXX"
                            className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 text-center tracking-widest text-lg"
                            maxLength={6}
                            autoFocus
                        />
                        <p className="mt-2 text-sm text-gray-500 text-center">
                            Sent to {phone}
                            <button
                                type="button"
                                onClick={() => setStep('PHONE')}
                                className="ml-2 text-blue-600 hover:underline"
                            >
                                Change
                            </button>
                        </p>
                    </div>
                    <button
                        type="submit"
                        disabled={loading || otp.length !== 6}
                        className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? 'Verifying...' : 'Verify & Login'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default LoginForm;
