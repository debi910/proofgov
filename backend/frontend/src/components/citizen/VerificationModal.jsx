import React, { useState } from 'react';
import { validateOTP } from '../../utils/validators';

const VerificationModal = ({ isOpen, onClose, onVerify, loading }) => {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleAccept = () => {
        if (!validateOTP(otp)) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }
        onVerify(true, otp);
    };

    const handleReject = () => {
        // Rejection doesn't strictly need OTP in some flows, but typically critical actions might.
        // Based on requirements: "Citizen rejects → ESCALATED".
        // We'll ask for confirmation but maybe not OTP for rejection unless specified.
        // The previous instructions said: "Valid 6-digit OTP is required for acceptance".
        // It didn't explicitly say for rejection.
        if (confirm('Are you sure you want to REJECT this work? This will escalate the complaint.')) {
            onVerify(false, null);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Verify Work Completion</h3>

                <p className="text-sm text-gray-600 mb-4">
                    Please review the "After" images carefully. If satisfied, enter the OTP sent to your phone to close the complaint.
                </p>

                {error && (
                    <div className="mb-4 p-2 bg-red-100 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Enter OTP to Accept
                    </label>
                    <input
                        type="text"
                        value={otp}
                        onChange={(e) => {
                            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                            setError('');
                        }}
                        placeholder="XXXXXX"
                        className="w-full px-3 py-2 border rounded-md text-center text-lg tracking-widest"
                        maxLength={6}
                    />
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleAccept}
                        disabled={loading || otp.length !== 6}
                        className="w-full py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                    >
                        {loading ? 'Processing...' : '✓ Accept & Close Complaint'}
                    </button>

                    <button
                        onClick={handleReject}
                        disabled={loading}
                        className="w-full py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 font-medium"
                    >
                        ✗ Reject (Escalate to Officer)
                    </button>

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="w-full py-2 text-gray-500 hover:text-gray-700 text-sm"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VerificationModal;
