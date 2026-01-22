import React, { useEffect } from 'react';
import ComplaintForm from './ComplaintForm';
import ComplaintCard from './ComplaintCard';
import useComplaints from '../../hooks/useComplaints';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';

const CitizenDashboard = () => {
    const { complaints, loading, error, fetchComplaints } = useComplaints();

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Title */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">My Grievances</h1>
                    <p className="text-gray-600 mt-2">File new complaints and track their resolution</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel: File New Complaint */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <ComplaintForm onSuccess={fetchComplaints} />
                        </div>
                    </div>

                    {/* Right Panel: My Complaints List */}
                    <div className="lg:col-span-2">
                        {/* Header with Refresh */}
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">
                                📋 My Complaints
                            </h2>
                            <button 
                                onClick={() => fetchComplaints()} 
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                            >
                                ↻ Refresh
                            </button>
                        </div>

                        {/* Loading State */}
                        {loading && <LoadingSpinner />}

                        {/* Error State */}
                        {error && <ErrorAlert message={error} />}

                        {/* Empty State */}
                        {!loading && complaints.length === 0 && (
                            <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-300 shadow-sm">
                                <p className="text-6xl mb-4">📝</p>
                                <p className="text-lg font-semibold text-gray-700">No grievances yet</p>
                                <p className="text-gray-500 mt-2">Submit your first grievance on the left to get started</p>
                            </div>
                        )}

                        {/* Complaints List */}
                        <div className="space-y-4">
                            {complaints.map(complaint => (
                                <ComplaintCard
                                    key={complaint.id}
                                    complaint={complaint}
                                    onUpdate={fetchComplaints}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
