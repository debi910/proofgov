import React, { useState, useEffect } from 'react';
import useComplaints from '../../hooks/useComplaints';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import { complaintAPI } from '../../api/complaint.api';

const OfficerDashboard = () => {
    const [selectedWorker, setSelectedWorker] = useState(null);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [assignmentLoading, setAssignmentLoading] = useState(false);
    const [assignmentMessage, setAssignmentMessage] = useState('');
    const { complaints, loading, error, fetchAllComplaints } = useComplaints();

    useEffect(() => {
        fetchAllComplaints();
    }, []);

    // Calculate stats from complaints
    const stats = {
        urgent: complaints.filter(c => c.status === 'SUBMITTED').length,
        pending: complaints.filter(c => c.status === 'ASSIGNED').length,
        inProgress: complaints.filter(c => c.status === 'IN_PROGRESS').length,
        resolved: complaints.filter(c => c.status === 'COMPLETED').length
    };

    // Mock workers (would come from API in full implementation)
    const workers = [
        { id: '550e8400-e29b-41d4-a716-446655440004', name: 'Field Worker', workload: 2, status: 'Active' },
        { id: 'worker-002', name: 'Jane Smith', workload: 1, status: 'Active' },
        { id: 'worker-003', name: 'Mike Johnson', workload: 0, status: 'Active' }
    ];

    const handleAssignWorker = async () => {
        if (!selectedComplaint || !selectedWorker) {
            setAssignmentMessage('Please select both a complaint and a worker');
            return;
        }

        setAssignmentLoading(true);
        setAssignmentMessage('');

        const result = await complaintAPI.assignWorker(selectedComplaint, selectedWorker);
        
        if (result.success) {
            setAssignmentMessage('✓ Worker assigned successfully!');
            setSelectedWorker(null);
            setSelectedComplaint(null);
            // Refresh complaints after 1 second
            setTimeout(() => {
                fetchAllComplaints();
                setAssignmentMessage('');
            }, 1000);
        } else {
            setAssignmentMessage(`✗ ${result.error}`);
        }

        setAssignmentLoading(false);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'SUBMITTED': return 'bg-red-100 text-red-800';
            case 'ASSIGNED': return 'bg-yellow-100 text-yellow-800';
            case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
            case 'COMPLETED': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        const icons = {
            'SUBMITTED': '📥',
            'ASSIGNED': '📋',
            'IN_PROGRESS': '🔧',
            'COMPLETED': '✅'
        };
        return icons[status] || '•';
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">My Complaints</h1>
                    <p className="text-gray-600 mt-2">Review complaints in your jurisdiction and assign workers</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Left: Complaints List */}
                    <div className="lg:col-span-3">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-red-500">
                                <p className="text-2xl font-bold text-red-600">{stats.urgent}</p>
                                <p className="text-xs text-gray-600 font-semibold">URGENT</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-yellow-500">
                                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                                <p className="text-xs text-gray-600 font-semibold">PENDING</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-blue-500">
                                <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                                <p className="text-xs text-gray-600 font-semibold">IN PROGRESS</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-green-500">
                                <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
                                <p className="text-xs text-gray-600 font-semibold">RESOLVED</p>
                            </div>
                        </div>

                        {/* Loading and Error States */}
                        {loading && <LoadingSpinner />}
                        {error && <ErrorAlert message={error} />}

                        {/* Complaints Table */}
                        {!loading && complaints.length === 0 ? (
                            <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-300 shadow-sm">
                                <p className="text-6xl mb-4">📋</p>
                                <p className="text-lg font-semibold text-gray-700">No complaints found</p>
                                <p className="text-gray-500 mt-2">All complaints have been resolved or are awaiting submission</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg shadow overflow-hidden">
                                <table className="w-full">
                                    <thead className="bg-gray-100 border-b-2 border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Complaint ID</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Department</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Status</th>
                                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Location</th>
                                            <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {complaints.map((complaint) => (
                                            <tr 
                                                key={complaint.id} 
                                                onClick={() => setSelectedComplaint(complaint.id)}
                                                className={`cursor-pointer transition-colors ${
                                                    selectedComplaint === complaint.id 
                                                        ? 'bg-blue-50' 
                                                        : 'hover:bg-gray-50'
                                                }`}
                                            >
                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{complaint.id || complaint._id}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{complaint.department}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(complaint.status)}`}>
                                                        {getStatusIcon(complaint.status)} {complaint.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{complaint.location}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Right: Assignment Panel */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">👥 Assign Worker</h3>

                            {/* Selected Complaint Info */}
                            {selectedComplaint && (
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                                    <p className="text-xs text-blue-900 font-semibold mb-2">SELECTED COMPLAINT:</p>
                                    <p className="text-sm font-semibold text-gray-900">
                                        {complaints.find(c => c.id === selectedComplaint)?.id || selectedComplaint}
                                    </p>
                                    <p className="text-xs text-gray-600 mt-1">
                                        {complaints.find(c => c.id === selectedComplaint)?.department}
                                    </p>
                                </div>
                            )}

                            <div className="space-y-3 mb-6">
                                {workers.map((worker) => (
                                    <div 
                                        key={worker.id}
                                        onClick={() => setSelectedWorker(worker.id)}
                                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                            selectedWorker === worker.id 
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 hover:border-blue-300'
                                        }`}
                                    >
                                        <p className="font-semibold text-gray-900">{worker.name}</p>
                                        <p className="text-xs text-gray-600 mt-1">
                                            📋 {worker.workload} active tasks
                                        </p>
                                        <p className="text-xs text-green-600 font-semibold mt-1">
                                            ✓ {worker.status}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={handleAssignWorker}
                                disabled={!selectedWorker || !selectedComplaint || assignmentLoading}
                                className="w-full px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {assignmentLoading ? '⏳ Assigning...' : '📋 Assign Worker'}
                            </button>

                            {/* Assignment Message */}
                            {assignmentMessage && (
                                <div className={`mt-4 p-3 rounded-lg text-sm font-semibold ${
                                    assignmentMessage.startsWith('✓') 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {assignmentMessage}
                                </div>
                            )}

                            {/* Instructions */}
                            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="text-xs text-blue-900 font-semibold">📌 How to assign:</p>
                                <p className="text-xs text-blue-800 mt-2">
                                    1. Click a complaint in the list
                                    2. Select a worker
                                    3. Click "Assign Worker"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Notes */}
                <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6">
                    <p className="font-bold text-yellow-900 mb-2">⚠️ Read-Only Access</p>
                    <p className="text-sm text-yellow-800">
                        You can view complaints and assign workers, but cannot close complaints or edit evidence. Only citizens can close complaints with OTP verification.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OfficerDashboard;
