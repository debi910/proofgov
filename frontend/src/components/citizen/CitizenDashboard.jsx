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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Submit New Complaint */}
                <div className="lg:col-span-1">
                    <ComplaintForm onSuccess={fetchComplaints} />
                </div>

                {/* Right Column: Complaint List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-900">My Grievances</h2>
                        <button onClick={() => fetchComplaints()} className="text-sm text-blue-600 hover:text-blue-800">Refresh</button>
                    </div>

                    {loading && <LoadingSpinner />}
                    {error && <ErrorAlert message={error} />}

                    {!loading && complaints.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                            <p className="text-gray-500">No complaints found. Submit one to get started!</p>
                        </div>
                    )}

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
    );
};

export default CitizenDashboard;
