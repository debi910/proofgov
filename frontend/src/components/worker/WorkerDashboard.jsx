import React, { useEffect } from 'react';
import useComplaints from '../../hooks/useComplaints';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';

const WorkerDashboard = () => {
    const { complaints, loading, error, fetchAllComplaints } = useComplaints();

    useEffect(() => {
        fetchAllComplaints();
    }, []);

    // Filter complaints assigned to this worker (would have worker_id in real implementation)
    const assignedTasks = complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS');

    const stats = {
        assigned: assignedTasks.filter(t => t.status === 'ASSIGNED').length,
        inProgress: assignedTasks.filter(t => t.status === 'IN_PROGRESS').length,
        completed: complaints.filter(c => c.status === 'COMPLETED').length
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'ASSIGNED': return 'bg-yellow-100 text-yellow-800';
            case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
            case 'COMPLETED': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusLabel = (status) => {
        const labels = {
            'ASSIGNED': '📋 Assigned',
            'IN_PROGRESS': '🔧 In Progress',
            'COMPLETED': '✅ Work Done'
        };
        return labels[status] || status;
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">My Assigned Tasks</h1>
                    <p className="text-gray-600 mt-2">Complete work assignments and upload proof of completion</p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
                        <p className="text-gray-600 text-sm font-semibold">ASSIGNED</p>
                        <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.assigned}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                        <p className="text-gray-600 text-sm font-semibold">IN PROGRESS</p>
                        <p className="text-3xl font-bold text-blue-600 mt-2">{stats.inProgress}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                        <p className="text-gray-600 text-sm font-semibold">COMPLETED</p>
                        <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
                    </div>
                </div>

                {/* Loading and Error States */}
                {loading && <LoadingSpinner />}
                {error && <ErrorAlert message={error} />}

                {/* Tasks List */}
                {!loading && assignedTasks.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg border-2 border-dashed border-gray-300">
                        <p className="text-6xl mb-4">✅</p>
                        <p className="text-lg font-semibold text-gray-700">No assigned tasks</p>
                        <p className="text-gray-500 mt-2">Great job! All tasks have been completed</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {assignedTasks.map((task) => (
                            <div key={task.id || task._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                                {/* Task Header */}
                                <div className="p-6 border-b border-gray-200">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">{task.department}</h3>
                                            <p className="text-gray-600 text-sm mt-1">📍 {task.location}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(task.status)}`}>
                                            {getStatusLabel(task.status)}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-700 text-base">{task.description}</p>

                                    {/* Meta Info */}
                                    <div className="flex gap-6 mt-4 text-sm text-gray-600">
                                        <span>🆔 {task.id || task._id}</span>
                                        <span>📅 Created: {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : 'Today'}</span>
                                    </div>
                                </div>

                                {/* Task Actions */}
                                <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
                                    <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors">
                                        📋 View Details
                                    </button>
                                    {task.status !== 'COMPLETED' && (
                                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                                            📸 Upload Proof & Mark Done
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {assignedTasks.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-300 shadow-sm">
                        <p className="text-6xl mb-4">✓</p>
                        <p className="text-lg font-semibold text-gray-700">No pending tasks</p>
                        <p className="text-gray-500 mt-2">All tasks are completed! Check back later for new assignments.</p>
                    </div>
                )}

                {/* Important Notes */}
                <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
                    <p className="font-bold text-blue-900 mb-3">📌 Important Guidelines</p>
                    <ul className="text-blue-800 space-y-2">
                        <li>• Upload clear, high-quality photos of completed work</li>
                        <li>• Evidence is append-only and cannot be deleted or modified</li>
                        <li>• Citizens will verify your work. Be thorough!</li>
                        <li>• All actions are recorded in the proof chain for transparency</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default WorkerDashboard;
