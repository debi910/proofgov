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
        // MOCK MODE - Accept all dummy credentials
        const validDummyPhones = ['9876543210', '9999999999', '8888888888', '9000000003', '9000000004', '9000000006'];
        
        if (validDummyPhones.includes(phone)) {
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
        // MOCK MODE - Map all dummy credentials
        const mockUsers = {
            '9876543210': { id: 'citizen-001', name: 'Test Citizen', role: 'citizen', phone: '9876543210' },
            '9999999999': { id: 'citizen-123', name: 'Test Citizen Legacy', role: 'citizen', phone: '9999999999' },
            '9000000003': { id: 'blockhead-001', name: 'Block Head', role: 'block_head', phone: '9000000003' },
            '9000000004': { id: 'officer-001', name: 'Officer', role: 'officer', phone: '9000000004' },
            '9000000006': { id: 'worker-001', name: 'Worker', role: 'worker', phone: '9000000006' },
            '8888888888': { id: 'admin-001', name: 'State Administrator', role: 'state_head', phone: '8888888888' }
        };

        if (mockUsers[phone] && otp === '123456') {
            const mockUser = mockUsers[phone];
            const mockToken = `mock-token-${phone}-${Date.now()}`;

            localStorage.setItem('authToken', mockToken);
            localStorage.setItem('currentUser', JSON.stringify(mockUser));

            return { success: true, data: { token: mockToken, user: mockUser } };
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
