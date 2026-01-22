import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Protected Route Wrapper - moved outside to avoid hook calling at route definition
const ProtectedRouteElement = <Dashboard />;

export const router = createBrowserRouter([
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/',
        element: <Dashboard />,
    },
    {
        path: '*',
        element: <NotFound />,
    }
]);
