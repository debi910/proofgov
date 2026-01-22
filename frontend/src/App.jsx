import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { AuthProvider } from './contexts/AuthContext';
import { ComplaintProvider } from './contexts/ComplaintContext';

function App() {
    return (
        <AuthProvider>
            <ComplaintProvider>
                <RouterProvider router={router} />
            </ComplaintProvider>
        </AuthProvider>
    );
}

export default App;
