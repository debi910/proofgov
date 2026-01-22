import { authAPI } from '../api/auth.api';

/**
 * Authentication Service Layer
 * Business logic for auth operations
 */

class AuthService {
    async sendOTP(email, phone, password) {
        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return {
                success: false,
                error: 'Invalid email format'
            };
        }

        // Validate phone number
        if (!/^[0-9]{10}$/.test(phone)) {
            return {
                success: false,
                error: 'Invalid phone number format'
            };
        }

        // Validate password
        if (!password || password.length < 6) {
            return {
                success: false,
                error: 'Password must be at least 6 characters'
            };
        }

        return await authAPI.sendOTP(email, phone, password);
    }

    async verifyOTP(email, phone, password, otp) {
        // Validate OTP
        if (!/^[0-9]{6}$/.test(otp)) {
            return {
                success: false,
                error: 'Invalid OTP format'
            };
        }

        return await authAPI.verifyOTP(email, phone, password, otp);
    }

    logout() {
        return authAPI.logout();
    }

    getCurrentUser() {
        return authAPI.getCurrentUser();
    }

    isAuthenticated() {
        return authAPI.isAuthenticated();
    }

    getUserRole() {
        const user = this.getCurrentUser();
        return user?.role || null;
    }
}

export default new AuthService();

export default new AuthService();
