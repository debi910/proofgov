import React, { useState } from 'react';

const OfficerDashboard = () => {
    const [selectedWorker, setSelectedWorker] = useState(null);

    // Mock complaints under officer's jurisdiction
    const complaints = [
        {
            id: 'COMP-2024-001',
            department: 'Water',
            location: '123 Main Street',
            status: 'ASSIGNED',
            sla: '72h',
            slaBreached: false,
            worker: 'John Doe',
            citizen: 'Ram Kumar',
            submitted: '2024-01-20'
        },
        {
            id: 'COMP-2024-002',
            department: 'Roads',
            location: 'Park Avenue',
            status: 'IN_PROGRESS',
            sla: '72h',
            slaBreached: false,
            worker: 'Jane Smith',
            citizen: 'Priya Singh',
            submitted: '2024-01-19'
        },
        {
            id: 'COMP-2024-003',
            department: 'Electricity',
            location: 'Market Street',
            status: 'SUBMITTED',
            sla: '72h',
            slaBreached: true,
            worker: null,
            citizen: 'Ajay Patel',
            submitted: '2024-01-15'
        }
    ];

    const workers = [
        { id: 1, name: 'John Doe', workload: 2, status: 'Active' },
        { id: 2, name: 'Jane Smith', workload: 1, status: 'Active' },
        { id: 3, name: 'Mike Johnson', workload: 0, status: 'Active' }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'SUBMITTED': return 'bg-red-100 text-red-800';
            case 'ASSIGNED': return 'bg-yellow-100 text-yellow-800';
            case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
            case 'WORK_DONE_BY_WORKER': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        const icons = {
            'SUBMITTED': '📥',
            'ASSIGNED': '📋',
            'IN_PROGRESS': '🔧',
            'WORK_DONE_BY_WORKER': '✅'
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
                                <p className="text-2xl font-bold text-red-600">1</p>
                                <p className="text-xs text-gray-600 font-semibold">URGENT</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-yellow-500">
                                <p className="text-2xl font-bold text-yellow-600">1</p>
                                <p className="text-xs text-gray-600 font-semibold">PENDING</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-blue-500">
                                <p className="text-2xl font-bold text-blue-600">1</p>
                                <p className="text-xs text-gray-600 font-semibold">IN PROGRESS</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-green-500">
                                <p className="text-2xl font-bold text-green-600">0</p>
                                <p className="text-xs text-gray-600 font-semibold">RESOLVED</p>
                            </div>
                        </div>

                        {/* Complaints Table */}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gray-100 border-b-2 border-gray-200">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Complaint ID</th>
                                        <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Department</th>
                                        <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Status</th>
                                        <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Worker</th>
                                        <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">SLA</th>
                                        <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {complaints.map((complaint) => (
                                        <tr key={complaint.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-900">{complaint.id}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{complaint.department}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(complaint.status)}`}>
                                                    {getStatusIcon(complaint.status)} {complaint.status.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {complaint.worker ? complaint.worker : '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold">
                                                <span className={complaint.slaBreached ? 'text-red-600 font-bold' : 'text-green-600'}>
                                                    {complaint.slaBreached ? '⚠️' : '✓'} {complaint.sla}
                                                </span>
                                            </td>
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
                    </div>

                    {/* Right: Assignment Panel */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 bg-white rounded-lg shadow p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">👥 Available Workers</h3>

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

                            <button className="w-full px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!selectedWorker}>
                                📋 Assign Worker
                            </button>

                            {/* Instructions */}
                            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="text-xs text-blue-900 font-semibold">📌 How to assign:</p>
                                <p className="text-xs text-blue-800 mt-2">
                                    1. Select worker from list
                                    2. Click "Assign Worker"
                                    3. Confirm assignment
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
