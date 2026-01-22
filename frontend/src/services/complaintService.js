import { complaintAPI } from '../api/complaint.api';
import { validateComplaintForm } from '../utils/validators';

/**
 * Complaint Service Layer
 * Business logic for complaint operations
 */

class ComplaintService {
    async submitComplaint(formData) {
        // Validate form data
        const validation = validateComplaintForm(formData);
        if (!validation.isValid) {
            return {
                success: false,
                error: 'Invalid form data',
                errors: validation.errors
            };
        }

        return await complaintAPI.submitComplaint(formData);
    }

    async getComplaints(filters) {
        return await complaintAPI.getComplaints(filters);
    }

    async getComplaintById(id) {
        return await complaintAPI.getComplaintById(id);
    }

    async assignOfficer(complaintId, officerId) {
        if (!complaintId || !officerId) {
            return {
                success: false,
                error: 'Complaint ID and Officer ID are required'
            };
        }

        return await complaintAPI.assignOfficer(complaintId, officerId);
    }

    async assignWorker(complaintId, workerId) {
        if (!complaintId || !workerId) {
            return {
                success: false,
                error: 'Complaint ID and Worker ID are required'
            };
        }

        return await complaintAPI.assignWorker(complaintId, workerId);
    }

    async markWorkDone(complaintId, beforeImages, afterImages) {
        if (!beforeImages || beforeImages.length === 0) {
            return {
                success: false,
                error: 'Before images are required'
            };
        }

        if (!afterImages || afterImages.length === 0) {
            return {
                success: false,
                error: 'After images are required'
            };
        }

        return await complaintAPI.markWorkDone(complaintId, beforeImages, afterImages);
    }

    async citizenVerification(complaintId, accepted, otp) {
        if (accepted && (!otp || !/^[0-9]{6}$/.test(otp))) {
            return {
                success: false,
                error: 'Valid 6-digit OTP is required for acceptance'
            };
        }

        return await complaintAPI.citizenVerification(complaintId, accepted, otp);
    }

    async getProofChain(complaintId) {
        return await complaintAPI.getProofChain(complaintId);
    }
}

export default new ComplaintService();
