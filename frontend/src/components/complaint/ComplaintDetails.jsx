import React from 'react';
import StatusBadge from '../common/StatusBadge';
import ImageGallery from './ImageGallery';
import ProofChain from './ProofChain';
import ActionHistory from './ActionHistory';
import { formatDate } from '../../utils/helpers';

const ComplaintDetails = ({ complaint }) => {
    if (!complaint) return null;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-6 border-b pb-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">
                        Grievance #{complaint.id.slice(0, 8)}
                    </h2>
                    <p className="text-sm text-gray-500">
                        Filed on {formatDate(complaint.createdAt)} • {complaint.department}
                    </p>
                </div>
                <StatusBadge status={complaint.status} />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details & Evidence */}
                <div className="lg:col-span-2">
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                        <p className="text-gray-700 bg-gray-50 p-4 rounded-md">
                            {complaint.description}
                        </p>
                    </div>

                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                        <p className="text-gray-700">{complaint.location}</p>
                    </div>

                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-3">Evidence</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <span className="text-xs font-bold uppercase text-gray-500 tracking-wider">Citizen Report</span>
                                <ImageGallery images={complaint.citizenImages} />
                            </div>
                            {complaint.workerAfterImages?.length > 0 && (
                                <div>
                                    <span className="text-xs font-bold uppercase text-gray-500 tracking-wider">Worker Completion</span>
                                    <ImageGallery images={complaint.workerAfterImages} />
                                </div>
                            )}
                        </div>
                    </div>

                    <ActionHistory history={complaint.history} />
                </div>

                {/* Right Column: Chain & Metadata */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                        <h4 className="font-medium text-gray-900 mb-2">Details</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Full ID</span>
                                <span className="font-mono text-xs">{complaint.id}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Department</span>
                                <span className="font-medium text-gray-900">{complaint.department}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Citizen</span>
                                <span className="font-medium text-gray-900">{complaint.citizenName || 'Anonymous'}</span>
                            </div>
                        </div>
                    </div>

                    <ProofChain chain={complaint.proofChain} />
                </div>
            </div>
        </div>
    );
};

export default ComplaintDetails;
