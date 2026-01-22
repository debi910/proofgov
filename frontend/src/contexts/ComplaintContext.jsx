import React, { createContext, useState, useContext, useCallback } from 'react';
import complaintsAPI from '../api/complaints.api';

const ComplaintContext = createContext(null);

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([]);
    const [currentComplaint, setCurrentComplaint] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch current user's complaints
    const fetchComplaints = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            // For citizen - fetch their own complaints
            const result = await complaintsAPI.getMyComplaints();
            if (result && result.success !== false) {
                setComplaints(result.data || result || []);
                setError(null);
            } else {
                setError(result.error || 'Failed to fetch complaints');
                setComplaints([]);
            }
        } catch (err) {
            setError('Failed to fetch complaints. Please try again.');
            setComplaints([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch all complaints (for admin/officers/block heads)
    const fetchAllComplaints = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await complaintsAPI.getAllComplaints();
            if (result && result.success !== false) {
                setComplaints(result.data || result || []);
                setError(null);
            } else {
                setError(result.error || 'Failed to fetch complaints');
                setComplaints([]);
            }
        } catch (err) {
            setError('Failed to fetch complaints. Please try again.');
            setComplaints([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch single complaint
    const fetchComplaintById = useCallback(async (id) => {
        setLoading(true);
        try {
            const result = await complaintsAPI.getComplaintById(id);
            if (result && result.success !== false) {
                setCurrentComplaint(result.data || result);
                setError(null);
                return { success: true, data: result.data || result };
            } else {
                setError(result.error || 'Failed to fetch complaint');
                return { success: false, error: result.error || 'Failed to fetch complaint' };
            }
        } catch (err) {
            setError('Failed to fetch complaint. Please try again.');
            return { success: false, error: 'Failed to fetch complaint' };
        } finally {
            setLoading(false);
        }
    }, []);

    // Submit new complaint
    const submitComplaint = async (data) => {
        setLoading(true);
        try {
            const result = await complaintsAPI.createComplaint(data);
            if (result && result.success !== false) {
                // Refresh list if successful
                await fetchComplaints();
                return { success: true, data: result.data || result };
            } else {
                return { success: false, error: result.error || 'Failed to submit complaint' };
            }
        } catch (err) {
            return { success: false, error: err.message || 'Failed to submit complaint' };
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
        fetchAllComplaints,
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
