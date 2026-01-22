import apiClient from './config';

/**
 * Authentication API calls
 */

export const authAPI = {
    /**
     * Send OTP to phone number
     * POST /api/auth/send-otp
     */
    sendOTP: async (phone) => {
        try {
            const response = await apiClient.post('/api/auth/send-otp', { phone });
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to send OTP'
            };
        }
    },

    /**
     * Verify OTP and login
     * POST /api/auth/verify-otp
     */
    verifyOTP: async (phone, otp) => {
        try {
            const response = await apiClient.post('/api/auth/verify-otp', {
                phone,
                otp
            });

            // Store token and user data
            if (response.data.token) {
                localStorage.setItem('authToken', response.data.token);
                localStorage.setItem('currentUser', JSON.stringify(response.data.user));
            }

            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Invalid OTP'
            };
        }
    },

    /**
     * Logout user
     */
    logout: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
        return { success: true };
    },

    /**
     * Get current user from localStorage
     */
    getCurrentUser: () => {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated: () => {
        return !!localStorage.getItem('authToken');
    }
};
