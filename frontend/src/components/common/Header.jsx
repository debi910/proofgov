import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES, ROLE_LABELS } from '../../utils/constants';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getRoleBadgeColor = (role) => {
        switch (role) {
            case ROLES.CITIZEN: return 'bg-blue-100 text-blue-800 border border-blue-300';
            case 'state_head': return 'bg-purple-100 text-purple-800 border border-purple-300';
            case ROLES.BLOCK_HEAD: return 'bg-orange-100 text-orange-800 border border-orange-300';
            case ROLES.OFFICER: return 'bg-green-100 text-green-800 border border-green-300';
            case ROLES.WORKER: return 'bg-amber-100 text-amber-800 border border-amber-300';
            default: return 'bg-gray-100 text-gray-800 border border-gray-300';
        }
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-lg">PG</span>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">ProofGov</span>
                    </div>

                    {/* Right Section */}
                    {user && (
                        <div className="flex items-center gap-6">
                            {/* Role Badge */}
                            <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${getRoleBadgeColor(user.role)} shadow-sm`}>
                                {ROLE_LABELS[user.role]}
                            </span>
                            
                            {/* User Info */}
                            <div className="text-right">
                                <div className="text-sm font-semibold text-gray-900">
                                    {user.name}
                                </div>
                                <div className="text-xs text-gray-500">
                                    {user.email}
                                </div>
                            </div>
                            
                            {/* Logout Button */}
                            <button
                                onClick={handleLogout}
                                className="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors px-4 py-2 rounded-lg hover:bg-red-50"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
