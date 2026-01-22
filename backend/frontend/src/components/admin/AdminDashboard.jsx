import React, { useState, useEffect } from 'react';
import DepartmentStats from './DepartmentStats';
import LoadingSpinner from '../common/LoadingSpinner';

const AdminDashboard = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    // Mock state-level metrics
    const stateMetrics = {
        totalComplaints: 156,
        resolved: 98,
        pending: 58,
        citizenVerified: 92,
        rejectionRate: 8,
        slaBreaches: 3
    };

    const departmentMetrics = [
        { dept: 'Water', total: 32, resolved: 24, rate: '75%' },
        { dept: 'Electricity', total: 28, resolved: 18, rate: '64%' },
        { dept: 'Roads', total: 26, resolved: 22, rate: '85%' },
        { dept: 'Gas', total: 18, resolved: 14, rate: '78%' },
        { dept: 'Drainage', total: 31, resolved: 15, rate: '48%' },
        { dept: 'Animal Control', total: 21, resolved: 5, rate: '24%' }
    ];

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">State Administration Dashboard</h1>
                    <p className="text-gray-600 mt-2">System-wide oversight and performance analytics</p>
                </div>

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-blue-500">
                                <p className="text-3xl font-bold text-blue-600">{stateMetrics.totalComplaints}</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">TOTAL</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-green-500">
                                <p className="text-3xl font-bold text-green-600">{stateMetrics.resolved}</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">RESOLVED</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-yellow-500">
                                <p className="text-3xl font-bold text-yellow-600">{stateMetrics.pending}</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">PENDING</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-purple-500">
                                <p className="text-3xl font-bold text-purple-600">{stateMetrics.citizenVerified}</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">VERIFIED</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-red-500">
                                <p className="text-3xl font-bold text-red-600">{stateMetrics.rejectionRate}%</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">REJECTION</p>
                            </div>
                            <div className="bg-white rounded-lg shadow p-4 text-center border-t-4 border-orange-500">
                                <p className="text-3xl font-bold text-orange-600">{stateMetrics.slaBreaches}</p>
                                <p className="text-xs text-gray-600 font-semibold mt-2">SLA BREACH</p>
                            </div>
                        </div>

                        {/* Department Metrics Table */}
                        <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
                            <div className="p-6 border-b-2 border-gray-200">
                                <h2 className="text-2xl font-bold text-gray-900">📊 Department-wise Resolution Rate</h2>
                            </div>
                            <table className="w-full">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Department</th>
                                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Total</th>
                                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Resolved</th>
                                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Rate</th>
                                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Progress</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {departmentMetrics.map((metric, idx) => {
                                        const rate = parseInt(metric.rate);
                                        return (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{metric.dept}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{metric.total}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{metric.resolved}</td>
                                                <td className="px-6 py-4 text-sm font-bold">{metric.rate}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div 
                                                            className={`h-2 rounded-full ${rate >= 75 ? 'bg-green-500' : rate >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                                            style={{ width: `${rate}%` }}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* DepartmentStats Component */}
                        <DepartmentStats />

                        {/* Public Trust Section */}
                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow p-6 border-l-4 border-green-500 mt-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">🔒 Public Trust & Transparency</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white rounded-lg p-4">
                                    <p className="text-sm font-bold text-gray-700 mb-2">Downloadable Proof Chains</p>
                                    <p className="text-xs text-gray-600">Citizens and officials can download cryptographic proof of all actions for any complaint</p>
                                    <button className="mt-3 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">
                                        View
                                    </button>
                                </div>
                                <div className="bg-white rounded-lg p-4">
                                    <p className="text-sm font-bold text-gray-700 mb-2">Citizen Verification Rate</p>
                                    <p className="text-2xl font-bold text-green-600">{Math.round(stateMetrics.citizenVerified / stateMetrics.resolved * 100)}%</p>
                                    <p className="text-xs text-gray-600 mt-1">of resolved complaints verified by citizens</p>
                                </div>
                                <div className="bg-white rounded-lg p-4">
                                    <p className="text-sm font-bold text-gray-700 mb-2">Zero Override Policy</p>
                                    <p className="text-xs text-gray-600">No admin or official can force-close complaints. Only citizens have closure authority.</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer Note */}
                        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
                            <p className="font-bold text-blue-900 mb-2">ℹ️ Administrative Scope</p>
                            <p className="text-sm text-blue-800">
                                As State Head, you have system-wide visibility but limited powers. You can view all data and generate reports, 
                                but cannot override citizen decisions, close complaints, or edit evidence. The system is designed to empower citizens 
                                and ensure complete accountability.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
