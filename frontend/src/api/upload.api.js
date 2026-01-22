import apiClient from './config';

/**
 * File upload API
 */

export const uploadAPI = {
    /**
     * Upload images
     * POST /api/upload
     */
    uploadImages: async (files) => {
        try {
            const formData = new FormData();

            files.forEach((file, index) => {
                formData.append('images', file);
            });

            const response = await apiClient.post('/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to upload images'
            };
        }
    },

    /**
     * Delete image (Only if allowed by system)
     * Note: In ProofGov, images are append-only, so this should rarely be used
     */
    deleteImage: async (imageUrl) => {
        try {
            const response = await apiClient.delete('/api/upload', {
                data: { imageUrl }
            });
            return {
                success: true,
                data: response.data
            };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to delete image'
            };
        }
    }
};
