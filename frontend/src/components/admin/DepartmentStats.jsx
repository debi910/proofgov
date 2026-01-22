import React from 'react';
import { DEPARTMENTS } from '../../utils/constants';

const DepartmentStats = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
                <div key={dept} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-semibold text-gray-700">{dept}</h3>
                    <div className="mt-4 flex items-end justify-between">
                        <div className="text-3xl font-bold text-gray-900">0</div>
                        <div className="text-sm text-green-600 font-medium">--%</div>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">Active Grievances</p>
                </div>
            ))}
        </div>
    );
};

export default DepartmentStats;
