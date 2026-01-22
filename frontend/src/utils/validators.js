/**
 * Validation utilities for ProofGov
 */

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
};

export const validatePassword = (password) => {
    return password && password.length >= 6;
};

export const validateOTP = (otp) => {
    const otpRegex = /^[0-9]{6}$/;
    return otpRegex.test(otp);
};

export const validateComplaintForm = (formData) => {
    const errors = {};

    if (!formData.department) {
        errors.department = 'Department is required';
    }

    if (!formData.location || formData.location.trim().length < 3) {
        errors.location = 'Location must be at least 3 characters';
    }

    if (!formData.description || formData.description.trim().length < 10) {
        errors.description = 'Description must be at least 10 characters';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

export const validateImageUpload = (file) => {
    const maxSize = import.meta.env.VITE_UPLOAD_MAX_SIZE || 5242880; // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
        return {
            isValid: false,
            error: 'Only JPEG, PNG, and WebP images are allowed'
        };
    }

    if (file.size > maxSize) {
        return {
            isValid: false,
            error: 'Image size must be less than 5MB'
        };
    }

    return { isValid: true };
};
