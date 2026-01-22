import React, { useState, useEffect } from 'react';
import DepartmentStats from './DepartmentStats';
import LoadingSpinner from '../common/LoadingSpinner';

const AdminDashboard = () => {
    // Placeholder methodology
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">State Administration Dashboard</h2>
                <div className="text-sm text-gray-500">State Head View</div>
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : (
                <>
                    <DepartmentStats />

                    <div className="mt-8 bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-bold mb-4">System Overview</h3>
                        <p className="text-gray-600">
                            Detailed analytics and complaint management features will be displayed here.
                        </p>
                        <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 rounded border border-yellow-200">
                            🚧 Admin features under construction
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
