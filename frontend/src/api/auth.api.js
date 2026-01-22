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
        // MOCK MODE
        if (phone === '9999999999' || phone === '8888888888') {
            console.log(`MOCK MODE: OTP sent to ${phone}`);
            return { success: true, data: { message: 'OTP sent successfully' } };
        }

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
        // MOCK MODE
        if (phone === '9999999999' && otp === '123456') {
            const mockUser = {
                id: 'citizen-123',
                name: 'Test Citizen',
                role: 'citizen',
                phone: '9999999999'
            };
            const mockToken = 'mock-jwt-token-12345';

            localStorage.setItem('authToken', mockToken);
            localStorage.setItem('currentUser', JSON.stringify(mockUser));

            return { success: true, data: { token: mockToken, user: mockUser } };
        }

        // MOCK MODE - ADMIN (State Head)
        if (phone === '8888888888' && otp === '123456') {
            const mockAdmin = {
                id: 'admin-001',
                name: 'State Administrator',
                role: 'state_head',
                phone: '8888888888'
            };
            const mockToken = 'mock-admin-token-99999';

            localStorage.setItem('authToken', mockToken);
            localStorage.setItem('currentUser', JSON.stringify(mockAdmin));

            return { success: true, data: { token: mockToken, user: mockAdmin } };
        }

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
