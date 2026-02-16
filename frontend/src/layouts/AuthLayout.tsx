import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout: React.FC = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                <h1 className="mb-6 text-3xl font-bold text-center text-blue-600">SIMKO</h1>
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
