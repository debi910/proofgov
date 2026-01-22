import React, { useState } from 'react';
import { STATUSES, ROLES } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import StatusBadge from '../common/StatusBadge';
import ImageGallery from '../complaint/ImageGallery';
import VerificationModal from './VerificationModal';
import { useAuth } from '../../hooks/useAuth';
import complaintService from '../../services/complaintService';

const ComplaintCard = ({ complaint, onUpdate }) => {
    const { user } = useAuth();
    const [showVerifyModal, setShowVerifyModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const isCitizen = user?.role === ROLES.CITIZEN;
    const canVerify = isCitizen && complaint.status === STATUSES.AWAITING_CITIZEN_VERIFICATION;

    const handleVerification = async (accepted, otp) => {
        setLoading(true);
        try {
            const result = await complaintService.citizenVerification(complaint.id, accepted, otp);
            if (result.success) {
                setShowVerifyModal(false);
                if (onUpdate) onUpdate();
            } else {
                alert(result.error);
            }
        } catch (error) {
            alert('Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">{complaint.department}</h3>
                    <p className="text-sm text-gray-500">{formatDate(complaint.createdAt)}</p>
                </div>
                <StatusBadge status={complaint.status} />
            </div>

            <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700">Description</h4>
                <p className="text-gray-600 mt-1">{complaint.description}</p>
            </div>

            <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700">Location</h4>
                <p className="text-gray-600 mt-1">{complaint.location}</p>
            </div>

            {/* Dual Evidence Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border-t pt-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-800">CITIZEN</span>
                        <span className="text-sm font-medium text-gray-700">Issue Photos</span>
                    </div>
                    <ImageGallery images={complaint.citizenImages} />
                </div>

                {(complaint.workerAfterImages?.length > 0) && (
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-800">WORKER</span>
                            <span className="text-sm font-medium text-gray-700">Completed Work</span>
                        </div>
                        <ImageGallery images={complaint.workerAfterImages} />
                    </div>
                )}
            </div>

            {/* Action Area */}
            {canVerify && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 text-yellow-600">
                            ⚠️
                        </div>
                        <div>
                            <h4 className="font-medium text-yellow-900">Action Required</h4>
                            <p className="text-sm text-yellow-800 mt-1">
                                The worker has marked this as completed. Please verify the "Completed Work" photos above.
                            </p>
                            <button
                                onClick={() => setShowVerifyModal(true)}
                                className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
                            >
                                Verify & Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {complaint.status === STATUSES.ESCALATED && (
                <div className="mt-4 p-3 bg-red-50 text-red-800 text-sm rounded border border-red-200">
                    <strong>Escalated:</strong> This complaint has been escalated to higher authorities.
                </div>
            )}

            <VerificationModal
                isOpen={showVerifyModal}
                onClose={() => setShowVerifyModal(false)}
                onVerify={handleVerification}
                loading={loading}
            />
        </div>
    );
};

export default ComplaintCard;
