import React, { useState } from 'react';
import { DEPARTMENTS } from '../../utils/constants';
import { validateComplaintForm, validateImageUpload } from '../../utils/validators';
import { uploadAPI } from '../../api/upload.api';
import complaintService from '../../services/complaintService';

const ComplaintForm = ({ onSuccess }) => {
    const [formData, setFormData] = useState({
        department: '',
        description: '',
        location: ''
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const validFiles = [];
        const errors = [];

        files.forEach(file => {
            const validation = validateImageUpload(file);
            if (validation.isValid) {
                validFiles.push(file);
            } else {
                errors.push(validation.error);
            }
        });

        if (errors.length > 0) {
            alert(`Some files were rejected:\n${errors.join('\n')}`);
        }

        setImages(prev => [...prev, ...validFiles].slice(0, 3)); // Max 3 images
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // 1. Validate Form
        const validation = validateComplaintForm(formData);
        if (!validation.isValid) {
            setError('Please fill in all required fields correctly.');
            setLoading(false);
            return;
        }

        if (images.length === 0) {
            setError('At least one evidence photo is required.');
            setLoading(false);
            return;
        }

        try {
            // 2. Upload Images
            const uploadResult = await uploadAPI.uploadImages(images);
            if (!uploadResult.success) {
                throw new Error('Image upload failed');
            }

            // 3. Submit Complaint
            const submitData = {
                ...formData,
                images: uploadResult.data.urls // Assuming API returns { urls: ['...'] }
            };

            const result = await complaintService.submitComplaint(submitData);
            if (result.success) {
                setFormData({ department: '', description: '', location: '' });
                setImages([]);
                if (onSuccess) onSuccess();
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError(err.message || 'Failed to submit complaint');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">File a New Grievance</h2>

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                        required
                    >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                        rows="3"
                        placeholder="Describe the issue in detail..."
                        required
                        minLength={10}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location / Address</label>
                    <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-3 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g. 123 Main St, Near City Park"
                        required
                        minLength={3}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Evidence Photos (Max 3)
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                                    <span>Upload files</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handleImageChange} />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                        </div>
                    </div>
                    {images.length > 0 && (
                        <div className="mt-2 text-sm text-gray-600">
                            {images.length} file(s) selected
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                >
                    {loading ? 'Submitting...' : 'Submit Grievance'}
                </button>
            </form>
        </div>
    );
};

export default ComplaintForm;
