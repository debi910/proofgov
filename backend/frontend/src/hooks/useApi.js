import { useState, useCallback } from 'react';
import apiClient from '../api/config';

export default function useApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const request = useCallback(async (apiFunc, ...args) => {
        setLoading(true);
        setError(null);
        try {
            const result = await apiFunc(...args);
            return result;
        } catch (err) {
            setError(err.message || 'Something went wrong');
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    return { loading, error, request };
}
