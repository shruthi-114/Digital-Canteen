import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute';
import Login from '../pages/Login';
import Register from '../pages/Register';
import StudentDashboard from '../pages/StudentDashboard';
import Cart from '../pages/Cart';
import OrderStatus from '../pages/OrderStatus';
import OrderHistory from '../pages/OrderHistory';
import AdminDashboard from '../pages/AdminDashboard';
import AdminOrders from '../pages/AdminOrders';
import { useAuth } from '../context/AuthContext';

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

            {/* Redirect root to appropriate dashboard */}
            <Route
                path="/"
                element={
                    <Navigate to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'} />
                }
            />

            {/* Student Routes */}
            <Route
                path="/dashboard"
                element={
                    <PrivateRoute allowedRole="student">
                        <StudentDashboard />
                    </PrivateRoute>
                }
            />
            <Route
                path="/cart"
                element={
                    <PrivateRoute allowedRole="student">
                        <Cart />
                    </PrivateRoute>
                }
            />
            <Route
                path="/orders"
                element={
                    <PrivateRoute allowedRole="student">
                        <OrderStatus />
                    </PrivateRoute>
                }
            />
            <Route
                path="/history"
                element={
                    <PrivateRoute allowedRole="student">
                        <OrderHistory />
                    </PrivateRoute>
                }
            />

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <PrivateRoute allowedRole="admin">
                        <AdminDashboard />
                    </PrivateRoute>
                }
            />
            <Route
                path="/admin/orders"
                element={
                    <PrivateRoute allowedRole="admin">
                        <AdminOrders />
                    </PrivateRoute>
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
};

export default AppRoutes;
