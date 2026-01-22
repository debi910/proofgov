import React, { useState, useRef } from 'react';
import { DEPARTMENTS } from '../../utils/constants';
import complaintsAPI from '../../api/complaints.api';

const ComplaintForm = ({ onSuccess }) => {
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        department: '',
        description: '',
        location: ''
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);
        const validFiles = [];
        const errors = [];

        files.forEach(file => {
            if (file.size > 5 * 1024 * 1024) {
                errors.push(`${file.name} exceeds 5MB limit`);
            } else if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
                errors.push(`${file.name} is not a valid image format`);
            } else {
                validFiles.push(file);
            }
        });

        if (errors.length > 0) {
            setError(`Some files were rejected:\n${errors.join('\n')}`);
            setTimeout(() => setError(null), 5000);
        }

        // Add new files but respect max 3 files limit
        setImages(prev => {
            const combined = [...prev, ...validFiles];
            if (combined.length > 3) {
                setError('Maximum 3 images allowed. Only first 3 images are kept.');
                setTimeout(() => setError(null), 5000);
                return combined.slice(0, 3);
            }
            return combined;
        });

        // Reset the input so the same file can be selected again
        if (e.target) {
            e.target.value = '';
        }
    };

    const handleRemoveImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        // Validate form
        if (!formData.department || !formData.description || !formData.location) {
            setError('Please fill in all required fields');
            setLoading(false);
            return;
        }

        if (formData.description.length < 10) {
            setError('Description must be at least 10 characters');
            setLoading(false);
            return;
        }

        try {
            // Submit complaint with photos to backend
            const result = await complaintsAPI.createComplaint({
                ...formData,
                photos: images
            });

            if (result.success) {
                setSuccess('Complaint submitted successfully!');
                setFormData({ department: '', description: '', location: '' });
                setImages([]);
                if (onSuccess) {
                    setTimeout(() => {
                        onSuccess();
                    }, 1500);
                }
            } else {
                setError(result.error || 'Failed to submit complaint');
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
                <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                    ⚠ {error}
                </div>
            )}

            {success && (
                <div className="mb-4 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg">
                    ✓ {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                    <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        required
                    >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        rows="4"
                        placeholder="Describe the issue in detail..."
                        required
                        minLength={10}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location / Address</label>
                    <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        placeholder="e.g. 123 Main St, Near City Park"
                        required
                        minLength={3}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Evidence Photos (Max 3)
                    </label>
                    <div 
                        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-blue-300 border-dashed rounded-lg bg-blue-50 hover:bg-blue-100 transition cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.add('bg-blue-200');
                        }}
                        onDragLeave={(e) => {
                            e.currentTarget.classList.remove('bg-blue-200');
                        }}
                        onDrop={(e) => {
                            e.preventDefault();
                            e.currentTarget.classList.remove('bg-blue-200');
                            const files = Array.from(e.dataTransfer.files);
                            handleImageChange({ target: { files } });
                        }}
                    >
                        <div className="space-y-1 text-center">
                            <svg className="mx-auto h-12 w-12 text-blue-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <div className="flex text-sm text-blue-600 justify-center">
                                <span className="font-semibold hover:text-blue-700">Click to upload</span>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF, WebP up to 5MB each</p>
                        </div>
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            className="sr-only" 
                            multiple 
                            accept="image/*" 
                            onChange={handleImageChange}
                        />
                    </div>

                    {/* Display uploaded images below upload area */}
                    {images.length > 0 && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-sm font-semibold text-gray-700 mb-3">
                                📸 {images.length} photo{images.length !== 1 ? 's' : ''} selected
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {images.map((img, idx) => (
                                    <div key={idx} className="relative group">
                                        <img
                                            src={URL.createObjectURL(img)}
                                            alt={`Preview ${idx + 1}`}
                                            className="w-full h-32 object-cover rounded-lg border-2 border-gray-300 shadow-sm"
                                        />
                                        <div className="absolute top-0 left-0 right-0 bottom-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition flex items-center justify-center">
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveImage(idx)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded font-medium text-sm opacity-0 group-hover:opacity-100 transition"
                                            >
                                                ✕ Remove
                                            </button>
                                        </div>
                                        <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                                            {idx + 1}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-3 text-xs text-gray-600">
                                ℹ️ Hover over images to remove. Up to {3 - images.length} more image{3 - images.length !== 1 ? 's' : ''} can be added.
                            </div>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading || !formData.department || !formData.description || !formData.location}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all"
                >
                    {loading ? (
                        <span className="flex items-center gap-2">
                            <span className="inline-block animate-spin">⚙️</span>
                            Submitting...
                        </span>
                    ) : (
                        'Submit Grievance'
                    )}
                </button>
            </form>
        </div>
    );
};

export default ComplaintForm;
