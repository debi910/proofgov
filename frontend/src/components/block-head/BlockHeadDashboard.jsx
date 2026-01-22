import React, { useState, useEffect } from 'react';
import useComplaints from '../../hooks/useComplaints';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';

const BlockHeadDashboard = () => {
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    const [selectedOfficer, setSelectedOfficer] = useState(null);
    const { complaints, loading, error, fetchAllComplaints } = useComplaints();

    useEffect(() => {
        fetchAllComplaints();
    }, []);

    // Mock officers (would come from API in full implementation)
    const officers = [
        { id: 1, name: 'Officer Singh', workload: 2, department: 'Water' },
        { id: 2, name: 'Officer Gupta', workload: 1, department: 'Roads' },
        { id: 3, name: 'Officer Sharma', workload: 3, department: 'Electricity' }
    ];

    const departments = ['All', 'Water', 'Electricity', 'Gas', 'Roads', 'Drainage', 'Animal Control'];

    // Filter complaints - show only SUBMITTED status (incoming complaints)
    const incomingComplaints = complaints.filter(c => c.status === 'SUBMITTED');
    
    const filteredComplaints = selectedDepartment === 'All' 
        ? incomingComplaints 
        : incomingComplaints.filter(c => c.department === selectedDepartment);

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'HIGH': return 'bg-red-100 text-red-800';
            case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
            case 'LOW': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">Block Head Dashboard</h1>
                    <p className="text-gray-600 mt-2">Monitor incoming complaints and assign officers</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Left: Complaints List */}
                    <div className="lg:col-span-3">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-red-500">
                                <p className="text-2xl font-bold text-red-600">{incomingComplaints.length}</p>
                                <p className="text-xs text-gray-600 font-semibold">PENDING</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-blue-500">
                                <p className="text-2xl font-bold text-blue-600">{complaints.filter(c => c.status === 'IN_PROGRESS').length}</p>
                                <p className="text-xs text-gray-600 font-semibold">IN PROGRESS</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-green-500">
                                <p className="text-2xl font-bold text-green-600">{complaints.filter(c => c.status === 'COMPLETED').length}</p>
                                <p className="text-xs text-gray-600 font-semibold">RESOLVED</p>
                            </div>
                        </div>

                        {/* Loading and Error States */}
                        {loading && <LoadingSpinner />}
                        {error && <ErrorAlert message={error} />}

                        {/* Department Filter */}
                        <div className="mb-6 flex gap-2 flex-wrap">
                            {departments.map((dept) => (
                                <button
                                    key={dept}
                                    onClick={() => setSelectedDepartment(dept)}
                                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                                        selectedDepartment === dept
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
                                    }`}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>

                        {/* Complaints Cards */}
                        {!loading && filteredComplaints.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                                <p className="text-6xl mb-4">📋</p>
                                <p className="text-lg font-semibold text-gray-600">No pending complaints</p>
                                <p className="text-sm text-gray-500 mt-2">All complaints in this category have been assigned</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {filteredComplaints.map((complaint) => (
                                    <div key={complaint.id || complaint._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-500">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">{complaint.id || complaint._id}</h3>
                                                <p className="text-gray-600 text-sm">Complaint from citizen</p>
                                            </div>
                                            <span className="px-3 py-1 rounded-full text-sm font-bold bg-red-100 text-red-800">
                                                NEW
                                            </span>
                                        </div>

                                        <div className="mb-4">
                                            <p className="text-gray-700 font-semibold mb-2">{complaint.department}</p>
                                            <p className="text-gray-600">📍 {complaint.location}</p>
                                            <p className="text-gray-600 mt-2 line-clamp-2">{complaint.description}</p>
                                        </div>

                                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                            <p className="text-sm text-gray-500">📅 {complaint.createdAt ? new Date(complaint.createdAt).toLocaleDateString() : 'Just now'}</p>
                                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm">
                                                👁️ View Details
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Officer Assignment Panel */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 bg-white rounded-lg shadow p-6 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">👨‍💼 Officers</h3>

                                <div className="space-y-3">
                                    {officers.map((officer) => (
                                        <div 
                                            key={officer.id}
                                            onClick={() => setSelectedOfficer(officer.id)}
                                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                                selectedOfficer === officer.id 
                                                    ? 'border-blue-600 bg-blue-50'
                                                    : 'border-gray-200 hover:border-blue-300'
                                            }`}
                                        >
                                            <p className="font-semibold text-gray-900">{officer.name}</p>
                                            <p className="text-xs text-gray-600 mt-1">
                                                {officer.department}
                                            </p>
                                            <p className="text-xs text-orange-600 font-semibold mt-1">
                                                📋 {officer.workload} complaints
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button className="w-full px-4 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!selectedOfficer}>
                                ✓ Assign Officer
                            </button>

                            {/* Info Box */}
                            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                <p className="text-xs text-blue-900 font-bold mb-2">ℹ️ Assignment Rules</p>
                                <ul className="text-xs text-blue-800 space-y-1">
                                    <li>• Select officer</li>
                                    <li>• Click "Assign Officer"</li>
                                    <li>• Officer can then assign workers</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Notes */}
                <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6">
                    <p className="font-bold text-yellow-900 mb-2">⚠️ Governance Policy</p>
                    <p className="text-sm text-yellow-800">
                        As Block Head, you assign officers to handle complaints. You cannot directly assign workers or close complaints. 
                        Workers report to officers, and only citizens can close complaints with OTP verification.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BlockHeadDashboard;
