import apiClient from './config';

/**
 * Complaint API calls
 */

export const complaintAPI = {
    /**
     * Submit new complaint
     * POST /api/complaints
     */
    submitComplaint: async (complaintData) => {
        try {
            const response = await apiClient.post('/api/complaints', complaintData);
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to submit complaint'
            };
        }
    },

    /**
     * Get complaints by role
     * GET /api/complaints
     */
    getComplaints: async (filters = {}) => {
        try {
            const response = await apiClient.get('/api/complaints', {
                params: filters
            });
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to fetch complaints'
            };
        }
    },

    /**
     * Get single complaint by ID
     * GET /api/complaints/:id
     */
    getComplaintById: async (id) => {
        try {
            const response = await apiClient.get(`/api/complaints/${id}`);
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to fetch complaint'
            };
        }
    },

    /**
     * Assign officer to complaint (Block Head only)
     * POST /api/complaints/:id/assign-officer
     */
    assignOfficer: async (complaintId, officerId) => {
        try {
            const response = await apiClient.post(
                `/api/complaints/${complaintId}/assign-officer`,
                { officerId }
            );
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to assign officer'
            };
        }
    },

    /**
     * Assign worker to complaint (Officer only)
     * POST /api/complaints/:id/assign-worker
     */
    assignWorker: async (complaintId, workerId) => {
        try {
            const response = await apiClient.post(
                `/api/complaints/${complaintId}/assign-worker`,
                { workerId }
            );
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to assign worker'
            };
        }
    },

    /**
     * Mark work as done (Worker only)
     * POST /api/complaints/:id/mark-work-done
     */
    markWorkDone: async (complaintId, beforeImages, afterImages) => {
        try {
            const response = await apiClient.post(
                `/api/complaints/${complaintId}/mark-work-done`,
                {
                    beforeImages,
                    afterImages
                }
            );
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to mark work as done'
            };
        }
    },

    /**
     * Citizen verification (Accept/Reject)
     * POST /api/complaints/:id/citizen-verification
     */
    citizenVerification: async (complaintId, accepted, otp) => {
        try {
            const response = await apiClient.post(
                `/api/complaints/${complaintId}/citizen-verification`,
                {
                    accepted,
                    otp
                }
            );
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Verification failed'
            };
        }
    },

    /**
     * Get proof chain for complaint
     * GET /api/complaints/:id/proof-chain
     */
    getProofChain: async (complaintId) => {
        try {
            const response = await apiClient.get(
                `/api/complaints/${complaintId}/proof-chain`
            );
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to fetch proof chain'
            };
        }
    }
};
