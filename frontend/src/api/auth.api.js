import apiClient from './config';

/**
 * Authentication API calls
 */

// 🧪 DUMMY USERS DATABASE
const dummyUsers = {
    'citizen@proofgov.com': {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Test Citizen',
        email: 'citizen@proofgov.com',
        phone: '9876543210',
        password: 'password123',
        role: 'citizen'
    },
    'blockhead@proofgov.com': {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'Block Head Officer',
        email: 'blockhead@proofgov.com',
        phone: '9000000003',
        password: 'password123',
        role: 'block_head'
    },
    'officer@proofgov.com': {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'Test Officer',
        email: 'officer@proofgov.com',
        phone: '9000000004',
        password: 'password123',
        role: 'officer'
    },
    'worker@proofgov.com': {
        id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'Field Worker',
        email: 'worker@proofgov.com',
        phone: '9000000006',
        password: 'password123',
        role: 'worker'
    },
    'admin@proofgov.com': {
        id: '550e8400-e29b-41d4-a716-446655440005',
        name: 'State Administrator',
        email: 'admin@proofgov.com',
        phone: '8888888888',
        password: 'password123',
        role: 'state_head'
    }
};

// Alternate lookup by phone
const dummyUsersByPhone = {
    '9876543210': dummyUsers['citizen@proofgov.com'],
    '9000000003': dummyUsers['blockhead@proofgov.com'],
    '9000000004': dummyUsers['officer@proofgov.com'],
    '9000000006': dummyUsers['worker@proofgov.com'],
    '8888888888': dummyUsers['admin@proofgov.com'],
    '9999999999': { id: 'citizen-legacy', name: 'Legacy Citizen', email: 'legacy@proofgov.com', phone: '9999999999', password: 'password123', role: 'citizen' }
};

export const authAPI = {
    /**
     * Send OTP to phone number
     * POST /api/auth/send-otp
     */
    sendOTP: async (email, phone, password) => {
        // MOCK MODE - Validate credentials
        const user = dummyUsers[email] || dummyUsersByPhone[phone];

        if (!user) {
            return {
                success: false,
                error: 'User not found. Please check your email and phone.'
            };
        }

        // Verify password
        if (user.password !== password) {
            return {
                success: false,
                error: 'Invalid password'
            };
        }

        // Verify phone matches email
        if (user.phone !== phone) {
            return {
                success: false,
                error: 'Phone number does not match this email account'
            };
        }

        console.log(`MOCK MODE: OTP sent to ${phone} (${email})`);
        return { success: true, data: { message: 'OTP sent successfully', email, phone } };
    },

    /**
     * Verify OTP and login
     * POST /api/auth/verify-otp
     */
    verifyOTP: async (email, phone, password, otp) => {
        // MOCK MODE - Validate all credentials
        const user = dummyUsers[email] || dummyUsersByPhone[phone];

        if (!user) {
            return {
                success: false,
                error: 'User not found'
            };
        }

        // Verify password
        if (user.password !== password) {
            return {
                success: false,
                error: 'Invalid password'
            };
        }

        // Verify phone
        if (user.phone !== phone) {
            return {
                success: false,
                error: 'Phone number does not match'
            };
        }

        // Verify OTP
        if (otp !== '123456') {
            return {
                success: false,
                error: 'Invalid OTP. Use 123456 for testing.'
            };
        }

        // Success - Create token and store user
        const mockToken = `mock-token-${email}-${Date.now()}`;
        const mockUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role
        };

        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('currentUser', JSON.stringify(mockUser));

        return { success: true, data: { token: mockToken, user: mockUser } };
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
