import React, { createContext, useState, useContext, useCallback } from 'react';
import complaintService from '../services/complaintService';

const ComplaintContext = createContext(null);

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([]);
    const [currentComplaint, setCurrentComplaint] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch complaints with filters
    const fetchComplaints = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            const result = await complaintService.getComplaints(filters);
            if (result.success) {
                setComplaints(result.data);
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Failed to fetch complaints');
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch single complaint
    const fetchComplaintById = useCallback(async (id) => {
        setLoading(true);
        try {
            const result = await complaintService.getComplaintById(id);
            if (result.success) {
                setCurrentComplaint(result.data);
            } else {
                setError(result.error);
            }
            return result;
        } finally {
            setLoading(false);
        }
    }, []);

    // Submit new complaint
    const submitComplaint = async (data) => {
        setLoading(true);
        try {
            const result = await complaintService.submitComplaint(data);
            if (result.success) {
                // Refresh list if successful
                await fetchComplaints();
            }
            return result;
        } finally {
            setLoading(false);
        }
    };

    const value = {
        complaints,
        currentComplaint,
        loading,
        error,
        fetchComplaints,
        fetchComplaintById,
        submitComplaint
    };

    return (
        <ComplaintContext.Provider value={value}>
            {children}
        </ComplaintContext.Provider>
    );
};

export const useComplaintContext = () => {
    const context = useContext(ComplaintContext);
    if (!context) {
        throw new Error('useComplaintContext must be used within a ComplaintProvider');
    }
    return context;
};
