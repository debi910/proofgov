import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
            <h1 className="text-9xl font-bold text-gray-200">404</h1>
            <p className="text-2xl font-semibold text-gray-700 mt-4">Page Not Found</p>
            <Link
                to="/"
                className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
                Go Home
            </Link>
        </div>
    );
};

export default NotFound;
