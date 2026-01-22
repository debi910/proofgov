import { apiClient } from './config';

/**
 * Complaints API - Backend Integration
 */

export const complaintsAPI = {
  /**
   * Create a new complaint with optional photos
   * @param {Object} data - Complaint data
   * @param {string} data.department - Department
   * @param {string} data.description - Description
   * @param {string} data.location - Location
   * @param {File[]} data.photos - Array of photo files
   * @param {string} userId - User ID for header authentication
   */
  async createComplaint(data, userId) {
    try {
      const formData = new FormData();
      formData.append('department', data.department);
      formData.append('description', data.description);
      formData.append('location', data.location);

      // Add photos if provided
      if (data.photos && data.photos.length > 0) {
        for (let i = 0; i < data.photos.length; i++) {
          formData.append('images', data.photos[i]);
        }
      }

      const response = await apiClient.post('/api/complaints', formData);

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Create complaint error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create complaint'
      };
    }
  },

  /**
   * Get all complaints (for all stakeholders)
   */
  async getAllComplaints() {
    try {
      const response = await apiClient.get('/api/complaints');

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Get all complaints error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch complaints'
      };
    }
  },

  /**
   * Get citizen's own complaints
   */
  async getMyComplaints() {
    try {
      const response = await apiClient.get('/api/complaints/my');

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Get my complaints error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch your complaints'
      };
    }
  },

  /**
   * Get specific complaint by ID
   * @param {string} complaintId - Complaint ID
   * @param {string} userId - User ID for header authentication
   */
  async getComplaintById(complaintId, userId) {
    try {
      const response = await apiClient.get(`/complaints/${complaintId}`, {
        headers: {
          'x-user-id': userId
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Get complaint error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch complaint'
      };
    }
  },

  /**
   * Upload evidence/proof photos
   * @param {Object} data - Evidence data
   * @param {string} data.complaintId - Complaint ID
   * @param {File[]} data.photos - Array of photo files
   * @param {string} userId - User ID for header authentication
   */
  async uploadEvidence(data, userId) {
    try {
      const formData = new FormData();
      formData.append('complaintId', data.complaintId);

      // Add photos if provided
      if (data.photos && data.photos.length > 0) {
        for (let i = 0; i < data.photos.length; i++) {
          formData.append('photos', data.photos[i]);
        }
      }

      const response = await apiClient.post('/work/upload-evidence', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-user-id': userId
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Upload evidence error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to upload evidence'
      };
    }
  },

  /**
   * Get worker's assigned complaints
   * @param {string} userId - User ID for header authentication
   */
  async getAssignedComplaints(userId) {
    try {
      const response = await apiClient.get('/work/assigned', {
        headers: {
          'x-user-id': userId
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Get assigned complaints error:', error);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch assigned complaints'
      };
    }
  }
};

export default complaintsAPI;
