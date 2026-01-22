import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { ROLES } from '../utils/constants';
import Header from '../components/common/Header';
import CitizenDashboard from '../components/citizen/CitizenDashboard';
import BlockHeadDashboard from '../components/block-head/BlockHeadDashboard';
import OfficerDashboard from '../components/officer/OfficerDashboard';
import WorkerDashboard from '../components/worker/WorkerDashboard';

const Dashboard = () => {
    const { user } = useAuth();

    const renderDashboard = () => {
        switch (user?.role) {
            case ROLES.CITIZEN:
                return <CitizenDashboard />;
            case ROLES.BLOCK_HEAD:
                return <BlockHeadDashboard />;
            case ROLES.OFFICER:
                return <OfficerDashboard />;
            case ROLES.WORKER:
                return <WorkerDashboard />;
            default:
                return (
                    <div className="p-8 text-center bg-gray-100 m-8 rounded">
                        <h2 className="text-xl font-bold">Welcome, {user?.name || 'User'}</h2>
                        <p className="text-gray-600">Role: {user?.role}</p>
                        <p className="text-sm mt-2 text-gray-500">Dashboard for this role is pending implementation.</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <main>
                {renderDashboard()}
            </main>
        </div>
    );
};

export default Dashboard;
