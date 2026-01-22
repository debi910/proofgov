import { authAPI } from '../api/auth.api';

/**
 * Authentication Service Layer
 * Business logic for auth operations
 */

class AuthService {
    async sendOTP(phone) {
        // Validate phone number
        if (!/^[0-9]{10}$/.test(phone)) {
            return {
                success: false,
                error: 'Invalid phone number format'
            };
        }

        return await authAPI.sendOTP(phone);
    }

    async verifyOTP(phone, otp) {
        // Validate OTP
        if (!/^[0-9]{6}$/.test(otp)) {
            return {
                success: false,
                error: 'Invalid OTP format'
            };
        }

        return await authAPI.verifyOTP(phone, otp);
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
