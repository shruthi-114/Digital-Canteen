import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, LayoutDashboard, History, ClipboardList, Package } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2">
                            <span className="text-xl font-bold text-green-600 tracking-tight">Digital Canteen</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-6">
                            {user.role === 'student' ? (
                                <>
                                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-green-600 flex items-center gap-1.5 transition-colors">
                                        <LayoutDashboard className="w-4 h-4" /> Menu
                                    </Link>
                                    <Link to="/history" className="text-sm font-medium text-gray-600 hover:text-green-600 flex items-center gap-1.5 transition-colors">
                                        <History className="w-4 h-4" /> Orders
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/admin" className="text-sm font-medium text-gray-600 hover:text-green-600 flex items-center gap-1.5 transition-colors">
                                        <Package className="w-4 h-4" /> Menu Management
                                    </Link>
                                    <Link to="/admin/orders" className="text-sm font-medium text-gray-600 hover:text-green-600 flex items-center gap-1.5 transition-colors">
                                        <ClipboardList className="w-4 h-4" /> Manage Orders
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {user.role === 'student' && (
                            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-all">
                                <ShoppingCart className="w-6 h-6" />
                                {cart.length > 0 && (
                                    <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                                        {cart.length}
                                    </span>
                                )}
                            </Link>
                        )}

                        <div className="h-8 w-px bg-gray-200 mx-2"></div>

                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-gray-900 leading-none">{user.name}</p>
                                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
