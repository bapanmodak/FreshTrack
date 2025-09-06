import React, { useContext } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from './AuthContext';
import LoadingSpinner from '../../pages/Shared/LoadingSpinner';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!user) {
        return <Navigate to="/register" replace />;
    }

    return children;
};

export default PrivateRoute;



