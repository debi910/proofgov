import React from 'react';
import { formatDate } from '../../utils/helpers';

const ActionHistory = ({ history }) => {
    if (!history || history.length === 0) return null;

    return (
        <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Action History</h4>
            <div className="space-y-3">
                {history.map((action, index) => (
                    <div key={index} className="flex gap-3 text-sm">
                        <div className="min-w-[120px] text-gray-500 text-xs mt-0.5">
                            {formatDate(action.timestamp)}
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">{action.title}</p>
                            <p className="text-gray-600">{action.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActionHistory;
